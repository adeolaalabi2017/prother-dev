/**
 * Apply step for the Agenta single-entry batch:
 *  1. Emit literal SQL for the new tool (INSERT, with DELETE guards)
 *  2. Apply everything to the local db/static.db snapshot
 *
 * Remote application is done via: bunx wrangler d1 execute prother --remote --file=<out>
 * Usage: bun scripts/apply-batch-agenta.ts <out.sql>
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import {
  NOW,
  TOOLS_AGENTA,
  generateD1Statements,
  checkInvariants,
} from "./add-batch-tools-agenta";

const OUT = process.argv[2];
if (!OUT) {
  console.error("usage: bun scripts/apply-batch-agenta.ts <out.sql>");
  process.exit(1);
}

checkInvariants(TOOLS_AGENTA);

function sqlStr(v: unknown): string {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "boolean") return String(v ? 1 : 0);
  if (typeof v === "number") return String(v); // keep timestamps intact; 0/1 flags pass through unchanged
  return "'" + String(v).replace(/'/g, "''") + "'";
}

const out: string[] = ["-- Agenta listing (verified 2026-12-19)", "PRAGMA foreign_keys=OFF;"];

for (const s of generateD1Statements()) {
  out.push(s.deleteSql.replace("? OR id = ?;", `${sqlStr(s.deleteParam)} OR id = ${sqlStr(s.deleteParam)};`));
  const colsMatch = s.insertSql.match(/\(([\s\S]*)\) VALUES \(([\s\S]*)\);/);
  if (!colsMatch) throw new Error("could not parse insert template");
  const cols = colsMatch[1].replace(/\s+/g, " ").trim();
  const values = s.insertParams.map(sqlStr).join(", ");
  out.push(`INSERT INTO tools (${cols}) VALUES (${values});`);
}

out.push("COMMIT;");

writeFileSync(OUT, out.join("\n\n") + "\n");
console.log(`wrote ${OUT} with ${out.length} statements`);

// ── Apply to the local static snapshot too ──
const dbPath = path.join(process.cwd(), "db", "static.db");
const db = new Database(dbPath);
const full = out.join("\n").replace(/^PRAGMA foreign_keys=OFF;$/m, "").replace(/^COMMIT;$/m, "");
for (const stmt of full.split(/;\n\n?/)) {
  // Strip comment lines before the emptiness check: the first chunk merges the
  // file comment with PRAGMA and the first DELETE, and must still run.
  const body = stmt
    .split("\n")
    .filter((l) => !l.trim().startsWith("--"))
    .join("\n")
    .trim();
  if (!body) continue;
  db.exec(body.endsWith(";") ? body : body + ";");
}
const counts = {
  total: db.prepare("SELECT COUNT(*) n FROM tools WHERE status='live'").get().n,
  agenta: db.prepare("SELECT COUNT(*) n FROM tools WHERE slug='agenta'").get().n,
};
if (counts.agenta !== 1) throw new Error("agenta row missing after apply");
console.log(`local snapshot ok: ${counts.total} live tools, agenta row present`);
