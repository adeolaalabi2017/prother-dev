/**
 * Apply step for the Crystal single-entry batch:
 *  1. Emit literal SQL for the new tool (INSERT, with DELETE guards)
 *  2. Apply everything to the local db/static.db snapshot
 *
 * Remote application is done via: bunx wrangler d1 execute prother --remote --file=<out>
 * Usage: bun scripts/apply-batch-crystal.ts <out.sql>
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import {
  TOOLS_CRYSTAL,
  generateD1Statements,
  checkInvariants,
} from "./add-batch-tools-crystal";

const OUT = process.argv[2];
if (!OUT) {
  console.error("usage: bun scripts/apply-batch-crystal.ts <out.sql>");
  process.exit(1);
}

checkInvariants(TOOLS_CRYSTAL);

function sqlStr(v: unknown): string {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "boolean") return String(v ? 1 : 0);
  if (typeof v === "number") return String(v);
  return "'" + String(v).replace(/'/g, "''") + "'";
}

const out: string[] = ["-- Crystal listing (verified 2026-12-29)"];

for (const s of generateD1Statements()) {
  out.push(s.deleteSql.replace("? OR id = ?;", `${sqlStr(s.deleteParam)} OR id = ${sqlStr(s.deleteParam)};`));
  const colsMatch = s.insertSql.match(/\(([\s\S]*)\) VALUES \(([\s\S]*)\);/);
  if (!colsMatch) throw new Error("could not parse insert template");
  const cols = colsMatch[1].replace(/\s+/g, " ").trim();
  const values = s.insertParams.map(sqlStr).join(", ");
  out.push(`INSERT INTO tools (${cols}) VALUES (${values});`);
}

writeFileSync(OUT, out.join("\n\n") + "\n");
console.log(`wrote ${OUT} with ${out.length} statements`);

// Apply to the local static snapshot too
const dbPath = path.join(process.cwd(), "db", "static.db");
const db = new Database(dbPath);
const full = out.join("\n").replace(/^PRAGMA foreign_keys=OFF;$/m, "").replace(/^COMMIT;$/m, "");
for (const stmt of full.split(/;\n\n?/)) {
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
  crystal: db.prepare("SELECT COUNT(*) n FROM tools WHERE slug='crystal'").get().n,
};
if (counts.crystal !== 1) throw new Error("crystal row missing after apply");
console.log(`local snapshot ok: ${counts.total} live tools, crystal row present`);
