/**
 * Link the September 2026 flagship ecosystem post to the December 2026
 * edition, so readers landing on the older edition can find the latest one.
 *
 * - Prepends a dated italic pointer to the post body (idempotent).
 * - Writes db/link-september-to-december-post.sql for prod D1.
 * - Applies the same UPDATE to the local db/static.db snapshot.
 *
 * Apply to prod with:
 *   bunx wrangler d1 execute prother --remote --file=db/link-september-to-december-post.sql
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const SLUG = "state-of-ai-tooling-ecosystem-2026";
const DEC_SLUG = "state-of-ai-tooling-december-2026";
const MARKER = `/journal/${DEC_SLUG}`;
const NOTE = `*December 2026 update: this is the September 2026 edition. Read the latest [State of AI tooling: December 2026](/journal/${DEC_SLUG}) for the 20 tools added in December and verified pricing checks.*`;

const NOW = Date.now();

function sqlStr(v: string): string {
  return "'" + v.replace(/'/g, "''") + "'";
}

const dbPath = path.join(process.cwd(), "db", "static.db");
const db = new Database(dbPath);
const row = db
  .prepare("SELECT body FROM posts WHERE slug = ?")
  .get(SLUG) as { body: string } | undefined;
if (!row) {
  throw new Error(`post not found in local snapshot: ${SLUG}`);
}

let nextBody: string;
if (row.body.includes(NOTE)) {
  console.log("local post already carries the December pointer; nothing to change");
  nextBody = row.body;
} else if (row.body.includes(MARKER)) {
  // Link already present in some other wording: do not duplicate it.
  console.log("local post already links the December edition; nothing to change");
  nextBody = row.body;
} else {
  nextBody = `${NOTE}\n\n${row.body}`;
  const upd = db.prepare(
    "UPDATE posts SET body = ?, updated_at = ? WHERE slug = ?",
  );
  upd.run(nextBody, NOW, SLUG);
  console.log("local snapshot updated for", SLUG);
}
db.close();

if (/[\u2014\u2013]/.test(NOTE)) {
  throw new Error("Banned em/en dash in the September update note");
}

const sql = `-- Link the September 2026 ecosystem post to the December 2026 edition
UPDATE posts
SET body = ${sqlStr(nextBody)},
    updated_at = ${NOW}
WHERE slug = '${SLUG}';
`;
const outPath = path.join(process.cwd(), "db", "link-september-to-december-post.sql");
writeFileSync(outPath, sql, "utf8");
console.log("wrote", outPath, `(${sql.length} bytes)`);
// Sanity check: the snapshot body must be readable UTF-8 (guard against stray bytes).
readFileSync(outPath, "utf8");
