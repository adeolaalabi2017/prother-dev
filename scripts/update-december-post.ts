/**
 * Update the December 2026 ecosystem post and the September 2026 pointer:
 *
 *  1. Fix the Gemini 4 Carbon / Argon pricing contradiction. The directory
 *     listings were updated on Dec 27, 2026 (Carbon $4.00 input / $0.20 cached
 *     / $20.00 output per 1M tokens; Argon unconfirmed, unlisted Dec 27), but
 *     the post still described the earlier $2/$10 announced tier as the live
 *     listing and said the owner had not decided yet.
 *  2. Include Crystal (added Dec 29, 2026) as the 21st December listing so the
 *     December post, hub, llms.txt and RSS all carry the same count.
 *
 * Writes db/update-december-post.sql for prod D1 and applies the same UPDATEs
 * to the local db/static.db snapshot.
 *
 * Apply to prod with:
 *   bunx wrangler d1 execute prother --remote --file=db/update-december-post.sql
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const DEC_SLUG = "state-of-ai-tooling-december-2026";
const SEP_SLUG = "state-of-ai-tooling-ecosystem-2026";
const NOW = Date.now();

type Replacement = [old: string, next: string];

const DEC_REPLACEMENTS: Replacement[] = [
  [
    "We added 20 tools to Prother in December, the busiest month the directory has had so far. Most of the action",
    "We added 20 tools to Prother in December's launch round, and [Crystal](/tools/crystal) joined on December 29 as the 21st December listing. It was the busiest month the directory has had so far. Most of the action",
  ],
  [
    "and Crystal joined on December 29 as the 21st December listing.",
    "and [Crystal](/tools/crystal) joined on December 29 as the 21st December listing.",
  ],
  [
    "Google and Meta filled out the middle of the bracket. Gemini 4 Argon (coding and agentic work) and Gemini 4 Carbon (long-horizon and cybersecurity work) joined our directory at the announced $2 input / $10 output introductory tier. When we re-checked Google's live Gemini API pricing page on Dec 27, 2026, Argon didn't appear on the table at all, and Carbon was listed at $4.00 input / $0.20 cached / $20.00 output with no free tier. We're keeping the intro note flagged on the directory listings until the owner decides whether to update them. Meta, meanwhile,",
    "Google and Meta filled out the middle of the bracket. Gemini 4 Argon (coding and agentic work) and Gemini 4 Carbon (long-horizon and cybersecurity work) were announced with a $2 input / $10 output introductory tier. When we re-checked Google's live Gemini API pricing page on Dec 27, 2026, Argon was no longer listed on the table at all, and Carbon was listed at $4.00 input / $0.20 cached / $20.00 output with no free tier. The directory listings now reflect that check: Carbon carries the live $4/$20 rates, and Argon is marked unconfirmed pending availability. Meta, meanwhile,",
  ],
  [
    "| Gemini 4 Carbon | Google | Up to 1M decode | $4.00 | $0.20 | $20.00 | ai.google.dev/gemini-api/docs/pricing (Dec 27). Implicit caching only; no free tier. Listing still shows $2/$10 announced tier. |",
    "| Gemini 4 Carbon | Google | Up to 1M decode | $4.00 | $0.20 | $20.00 | ai.google.dev/gemini-api/docs/pricing (Dec 27). Implicit caching only; no free tier. Matches the directory listing. |",
  ],
  [
    "| Gemini 4 Argon | Google | Undisclosed | $2.00 (intro) | $0.10 (95% off) | $10.00 (intro) | Directory listing from launch announcement; not shown on Dec 27 pricing table. |",
    "| Gemini 4 Argon | Google | Undisclosed | Unconfirmed | Unconfirmed | Unconfirmed | Announced at $2 / $10 intro with cached input 95% off; not listed on Google's Dec 27 pricing table, and the directory marks pricing unconfirmed. |",
  ],
  [
    "All 20 December tools are live on prother.dev with their feature tables and honest pricing labels.",
    "All 21 December tools are live on prother.dev with their feature tables and honest pricing labels.",
  ],
  [
    "## Editorial and verification notes (Dec 26 to 27, 2026)",
    "## Editorial and verification notes (Dec 26 to 29, 2026)",
  ],
  [
    "The Prother directory listings were updated on Dec 27 to match: Carbon carries the $4/$20 rates and Argon is marked unconfirmed (unlisted Dec 27, 2026).\n- Crystal (added Dec 29): free and open-source AI design tool under GNU AGPL v3,",
    "The Prother directory listings were updated on Dec 27 to match: Carbon carries the $4/$20 rates and Argon is marked unconfirmed (unlisted Dec 27, 2026).\n- Crystal (added Dec 29): [Crystal](/tools/crystal), a free and open-source AI design tool under GNU AGPL v3,",
  ],
  [
    "- Gemini 4 Carbon and Argon: Google's live pricing page (fetched Dec 27) lists `gemini-4-carbon` at $4.00 / $0.20 / $20.00 (implicit caching only, no free tier) and does not list `gemini-4-argon`. Prother's directory still shows the earlier $2/$10 introductory announced tier; both are kept transparent above pending owner call on updating those listings.",
    "- Gemini 4 Carbon and Argon: Google's live pricing page (fetched Dec 27) lists `gemini-4-carbon` at $4.00 / $0.20 / $20.00 (implicit caching only, no free tier) and does not list `gemini-4-argon`. The Prother directory listings were updated on Dec 27 to match: Carbon carries the $4/$20 rates and Argon is marked unconfirmed (unlisted Dec 27, 2026).\n- Crystal (added Dec 29): [Crystal](/tools/crystal), a free and open-source AI design tool under GNU AGPL v3, verified against crystal.design and github.com/crystal-inc/crystal; not part of the original 20-tool December launch round covered in the pricing sections above.",
  ],
];

const DEC_EXCERPT_OLD =
  "A look at the 20 AI tools added to Prother in December 2026: flat flagship token pricing, Nano Banana 3 layered image costs, and production agent runtimes.";
const DEC_EXCERPT_NEW =
  "A look at the 21 AI tools added to Prother in December 2026: flat flagship token pricing, Nano Banana 3 layered image costs, and production agent runtimes.";

const SEP_OLD =
  "for the 20 tools added in December and verified pricing checks.";
const SEP_NEW =
  "for the 21 tools added in December and verified pricing checks.";

function applyReplacements(body: string, replacements: Replacement[], label: string): string {
  let out = body;
  for (const [oldText, newText] of replacements) {
    const first = out.indexOf(oldText);
    if (first === -1) continue;
    if (out.indexOf(oldText, first + 1) !== -1) {
      throw new Error(`${label}: expected text matched more than once: ${oldText.slice(0, 70)}...`);
    }
    out = out.slice(0, first) + newText + out.slice(first + oldText.length);
  }
  for (const [oldText, newText] of replacements) {
    if (out.includes(oldText)) {
      throw new Error(`${label}: old text still present after update: ${oldText.slice(0, 70)}...`);
    }
    if (!out.includes(newText)) {
      throw new Error(`${label}: neither old nor new text present: ${oldText.slice(0, 70)}...`);
    }
  }
  if (/[\u2014\u2013]/.test(out)) throw new Error(`${label}: banned em/en dash in updated body`);
  return out;
}

function sqlStr(v: string): string {
  return "'" + v.replace(/'/g, "''") + "'";
}

const dbPath = path.join(process.cwd(), "db", "static.db");
const db = new Database(dbPath);

const dec = db.prepare("SELECT body, excerpt FROM posts WHERE slug = ?").get(DEC_SLUG) as
  | { body: string; excerpt: string }
  | undefined;
if (!dec) throw new Error(`post not found in local snapshot: ${DEC_SLUG}`);
const sep = db.prepare("SELECT body FROM posts WHERE slug = ?").get(SEP_SLUG) as
  | { body: string }
  | undefined;
if (!sep) throw new Error(`post not found in local snapshot: ${SEP_SLUG}`);

const decBody = applyReplacements(dec.body, DEC_REPLACEMENTS, DEC_SLUG);
if (decBody === dec.body) throw new Error("December post body did not change");
const decExcerpt = dec.excerpt === DEC_EXCERPT_NEW ? dec.excerpt : dec.excerpt === DEC_EXCERPT_OLD ? DEC_EXCERPT_NEW : null;
if (decExcerpt === null) {
  throw new Error(`December post excerpt mismatch: ${dec.excerpt}`);
}
const sepBody = applyReplacements(sep.body, [[SEP_OLD, SEP_NEW]], SEP_SLUG);

// Post-update guards: no stale Gemini intro wording and no "20" count wording left.
for (const stale of [
  "Listing still shows $2/$10 announced tier",
  "pending owner call on updating those listings",
  "$2.00 (intro)",
  "$10.00 (intro)",
  "We added 20 tools to Prother in December, the busiest month",
  "All 20 December tools are live",
]) {
  if (decBody.includes(stale)) throw new Error(`stale text still present: ${stale}`);
}
const fixed = decBody.match(
  /Gemini 4 Carbon \| Google \| Up to 1M decode \| \$4\.00 \| \$0\.20 \| \$20\.00/g,
) ?? [];
if (fixed.length !== 1) throw new Error(`Carbon table row missing or duplicated: ${fixed.length}`);

const updateDec = db.prepare(
  "UPDATE posts SET body = ?, excerpt = ?, updated_at = ? WHERE slug = ?",
);
updateDec.run(decBody, decExcerpt, NOW, DEC_SLUG);
db.prepare("UPDATE posts SET body = ?, updated_at = ? WHERE slug = ?").run(sepBody, NOW, SEP_SLUG);
db.close();

const sql = `-- Fix December 2026 post Gemini 4 Carbon/Argon pricing and include Crystal (21 December listings)
UPDATE posts
SET body = ${sqlStr(decBody)},
    excerpt = ${sqlStr(decExcerpt)},
    updated_at = ${NOW}
WHERE slug = '${DEC_SLUG}';

UPDATE posts
SET body = ${sqlStr(sepBody)},
    updated_at = ${NOW}
WHERE slug = '${SEP_SLUG}';
`;
const outPath = path.join(process.cwd(), "db", "update-december-post.sql");
writeFileSync(outPath, sql, "utf8");
console.log(`updated ${DEC_SLUG} (${dec.body.length} -> ${decBody.length} chars) and ${SEP_SLUG}`);
console.log("wrote", outPath);
