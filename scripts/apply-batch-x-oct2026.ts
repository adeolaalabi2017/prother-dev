/**
 * Apply step for the X October 2026 batch:
 *  1. Emit literal SQL for the 14 new tools (INSERT, with DELETE guards)
 *  2. Emit UPDATE statements fixing two mislabeled existing listings
 *     (clef-flash, mai-transcribe-2-streaming) with verified copy and features
 *  3. Apply everything to the local db/static.db snapshot
 *  4. Add the 4 verified feature overlays to db/compare-features.json
 *
 * Remote application is done via: bunx wrangler d1 execute prother --remote --file=<out>
 * Usage: bun scripts/apply-batch-x-oct2026.ts <out.sql>
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import {
  NOW,
  TOOLS_X_OCT2026,
  FEATURE_PATCHES,
  generateD1Statements,
  checkInvariants,
  D1_AI_MODELS,
} from "./add-batch-tools-x-oct2026";

const OUT = process.argv[2];
if (!OUT) {
  console.error("usage: bun scripts/apply-batch-x-oct2026.ts <out.sql>");
  process.exit(1);
}

checkInvariants(TOOLS_X_OCT2026);
checkInvariants(FEATURE_PATCHES);

function sqlStr(v: unknown): string {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number" || typeof v === "boolean") return String(v ? 1 : 0);
  return "'" + String(v).replace(/'/g, "''") + "'";
}

const out: string[] = ["-- X curated October 2026 batch (verified 2026-12-09)", "PRAGMA foreign_keys=OFF;"];

for (const s of generateD1Statements()) {
  out.push(s.deleteSql.replace("? OR id = ?;", `${sqlStr(s.deleteParam)} OR id = ${sqlStr(s.deleteParam)};`));
  const colsMatch = s.insertSql.match(/\(([\s\S]*)\) VALUES \(([\s\S]*)\);/);
  if (!colsMatch) throw new Error("could not parse insert template");
  const cols = colsMatch[1].replace(/\s+/g, " ").trim();
  const values = s.insertParams.map(sqlStr).join(", ");
  out.push(`INSERT INTO tools (${cols}) VALUES (${values});`);
}

// ── Fix 1: clef-flash is mislabeled as an audio/speech model ──
// Verified against https://blog.cloudflare.com/clef-decision-models (Oct 1, 2026):
// Clef-flash is an open-source decision model on a Qwen3.5-9B base for
// classification and routing, served on Workers AI.
out.push(
  `UPDATE tools SET
  name = 'Cloudflare Clef-flash',
  tagline = 'Open-source 9B decision model for low-latency classification and agent routing on Workers AI',
  description = 'Clef-flash is Cloudflare''s fast open-source decision model, built on a Qwen3.5-9B base, returning schema-bound typed answers with calibrated probabilities for classification, routing, and agent decisions.',
  pricing_model = 'open_source',
  starting_price = 'Free weights',
  pricing_note = 'Open-source weights; served on Cloudflare Workers AI with usage-based pricing, or self-hosted. Companion to the 27B Clef model.',
  category_id = ${sqlStr(D1_AI_MODELS)},
  features_json = ${sqlStr(
    JSON.stringify({
      "Context Window": "Undisclosed",
      Parameters: "9B (Qwen3.5 base)",
      Modality: "Text (typed decision outputs)",
      Licensing: "Open source",
      "API Availability": "Cloudflare Workers AI",
      "Local Deployment": "Yes (open weights)",
    }),
  )},
  content_updated_at = ${NOW},
  pricing_checked_at = ${NOW},
  verified_at = ${NOW}
WHERE slug = 'clef-flash';`,
);

// ── Fix 2: MAI-Transcribe-2-streaming gets its real name, verified specs, and model category ──
// Verified against https://microsoft.ai/news/our-first-streaming-transcription-model/
out.push(
  `UPDATE tools SET
  name = 'MAI Transcribe 2',
  tagline = 'Microsoft''s streaming transcription model with real-time partials in 60 languages',
  description = 'MAI Transcribe 2 Streaming is Microsoft AI''s first streaming transcription model, ranked no. 1 on Artificial Analysis for final and partial transcript accuracy, with first hypotheses just over 100ms after audio arrives.',
  category_id = ${sqlStr(D1_AI_MODELS)},
  features_json = ${sqlStr(
    JSON.stringify({
      "Context Window": "Streaming audio (undisclosed length)",
      Parameters: "Undisclosed",
      Modality: "Speech to text (60 languages, continuous language detection)",
      Licensing: "Proprietary (Microsoft AI)",
      "API Availability": "Microsoft AI / Azure",
      "Local Deployment": "No",
    }),
  )},
  content_updated_at = ${NOW},
  pricing_checked_at = ${NOW},
  verified_at = ${NOW}
WHERE slug = 'mai-transcribe-2-streaming';`,
);

out.push("COMMIT;");
writeFileSync(OUT, out.join("\n\n") + "\n");
console.log(`wrote ${OUT} with ${out.length} statements`);

// ── Apply to the local static snapshot too ──
const dbPath = path.join(process.cwd(), "db", "static.db");
const db = new Database(dbPath);
const full = out.join("\n").replace(/^PRAGMA foreign_keys=OFF;$/m, "").replace(/^COMMIT;$/m, "");
for (const stmt of full.split(/;\n\n?/)) {
  const s = stmt.trim();
  if (!s || s.startsWith("--")) continue;
  db.exec(s.endsWith(";") ? s : s + ";");
}
const counts = {
  added: db.prepare("SELECT COUNT(*) n FROM tools WHERE slug LIKE 'cmucrh2x%'").get().n,
  clef: db.prepare("SELECT name, category_id, features_json FROM tools WHERE slug='clef-flash'").get(),
  mai: db.prepare("SELECT name, category_id FROM tools WHERE slug='mai-transcribe-2-streaming'").get(),
};
console.log("local static.db:", JSON.stringify(counts, null, 1));
db.close();

// ── Feature overlays for the 4 duplicate entries (empty rows only, build-time) ──
const overlayPath = path.join(process.cwd(), "db", "compare-features.json");
const overlay = JSON.parse(readFileSync(overlayPath, "utf8"));
let added = 0;
for (const [slug, features] of Object.entries(FEATURE_PATCHES)) {
  if (!overlay[slug]) {
    overlay[slug] = features;
    added++;
  }
}
writeFileSync(overlayPath, JSON.stringify(overlay, null, 2) + "\n");
console.log(`compare-features.json: added ${added} overlays`);
