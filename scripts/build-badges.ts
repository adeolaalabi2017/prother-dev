/**
 * Build-time replacement for the retired GET /api/badge/[slug] route.
 *
 * Writes public/badges/<slug>.svg for every live tool using the exact
 * renderBadgeSvg port from the route (pre-conversion commit). Data shape
 * mirrors d1BadgeTool (src/lib/d1/content.ts): live tool + published
 * review aggregate, so label/sublabel/isPick resolve identically:
 *
 *   editors_pick = 1  -> "EDITOR'S PICK" (ember subText, isPick)
 *   rating (>= 3 published reviews) -> "VERIFIED" + "N.N ★"
 *   otherwise         -> "FEATURED"
 *
 * Run: bun run scripts/build-badges.ts [--refresh]
 */
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "badges");
const REFRESH = process.argv.includes("--refresh");

const { default: Database } = await import("better-sqlite3");

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}

// Ported verbatim from src/app/api/badge/[slug]/route.ts (pre-conversion).
function renderBadgeSvg({
  label,
  sublabel,
  theme = "dark",
  isPick = false,
}: {
  label: string;
  sublabel?: string;
  theme?: string;
  isPick?: boolean;
}): string {
  const isLight = theme === "light";
  const bg = isLight ? "#F8F6F1" : "#0D0E12";
  const bgEnd = isLight ? "#EFECE4" : "#14151B";
  const border = isLight ? "#E0DCD2" : "#22252C";
  const brandText = isLight ? "#1A1714" : "#FFFFFF";
  const subText = isPick ? "#FF8A3D" : isLight ? "#5C564E" : "#9E9AA6";
  const ember = "#FF6A00";

  const statusText = sublabel ? `${label} · ${sublabel}` : label;
  const escapedStatus = escapeXml(statusText.toUpperCase());

  // Approximate character width calculation
  const charWidth = 7.4;
  const statusWidth = Math.ceil(escapedStatus.length * charWidth);
  const totalWidth = Math.max(198, 98 + statusWidth + 18);
  const height = 34;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${height}" viewBox="0 0 ${totalWidth} ${height}" role="img" aria-label="Prother: ${escapedStatus}">
  <defs>
    <linearGradient id="protherBadgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}" />
      <stop offset="100%" stop-color="${bgEnd}" />
    </linearGradient>
  </defs>
  <rect width="${totalWidth}" height="${height}" rx="8" fill="url(#protherBadgeGrad)" stroke="${border}" stroke-width="1"/>

  <!-- Brand Glyph (Index Stack) -->
  <g transform="translate(10, 8)">
    <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
      <rect x="4" y="6.5" width="14.5" height="4.75" rx="1.5" fill="${brandText}" />
      <rect x="21" y="6.5" width="7" height="4.75" rx="1.5" fill="${ember}" fill-opacity="0.55" />
      <rect x="4" y="13.625" width="24" height="4.75" rx="1.5" fill="${ember}" />
      <rect x="4" y="20.75" width="12" height="4.75" rx="1.5" fill="${brandText}" fill-opacity="0.55" />
    </svg>
  </g>
  <text x="34" y="21.5" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="900" letter-spacing="1.2" fill="${brandText}">PROTHER</text>

  <!-- Divider -->
  <line x1="93" y1="9" x2="93" y2="25" stroke="${border}" stroke-width="1.2" />

  <!-- Badge Status Details -->
  <text x="103" y="21.5" font-family="ui-monospace, 'SF Mono', Menlo, Consolas, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8" fill="${subText}">
    ${escapedStatus}
  </text>
</svg>`;
}

// ── Data (mirrors d1BadgeTool) ───────────────────────────────────────────
if (!existsSync(path.join(ROOT, "db", "static.db"))) {
  throw new Error("[badges] db/static.db missing: run scripts/build-static-data.ts first");
}
const db = new Database(path.join(ROOT, "db", "static.db"), { readonly: true });

const toolCount = db
  .prepare("SELECT COUNT(*) AS c FROM tools WHERE status = 'live'")
  .get().c;
if (toolCount === 0) {
  throw new Error("[badges] empty tools table: refusing to write an empty badge set");
}

// Published review sums per tool (the route aggregated up to 200 reviews;
// small dirs never exceed that, so a grouped SUM is equivalent).
const reviewSums = new Map<string, { n: number; se: number; sp: number; sv: number }>();
for (const r of db
  .prepare(
    `SELECT tool_id, COUNT(*) AS n, SUM(ease) AS se, SUM(power) AS sp, SUM(value) AS sv
     FROM reviews WHERE status = 'published' GROUP BY tool_id`,
  )
  .iterate() as IterableIterator<{ tool_id: string; n: number; se: number; sp: number; sv: number }>) {
  reviewSums.set(r.tool_id, r);
}

// ── Emit ─────────────────────────────────────────────────────────────────
if (REFRESH && existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

const rows = db
  .prepare(
    "SELECT id, slug, editors_pick, rating_sum_x100, review_count FROM tools WHERE status = 'live' ORDER BY slug",
  )
  .all() as { id: string; slug: string; editors_pick: number; rating_sum_x100: number; review_count: number }[];

let written = 0;
let picks = 0;
let verified = 0;
const t0 = Date.now();
for (const tool of rows) {
  let label = "VERIFIED";
  let sublabel: string | undefined;
  let isPick = false;

  if (tool.editors_pick === 1) {
    label = "EDITOR'S PICK";
    isPick = true;
    picks++;
  } else {
    // Same aggregate rule as the route: overall rating from published
    // reviews, null below 3 reviews.
    const agg = reviewSums.get(tool.id);
    const rating =
      agg && agg.n >= 3
        ? round1((agg.se + agg.sp + agg.sv) / (3 * agg.n))
        : null;
    if (rating) {
      sublabel = `${rating.toFixed(1)} ★`;
      verified++;
    } else {
      label = "FEATURED";
    }
  }

  writeFileSync(
    path.join(OUT_DIR, `${tool.slug}.svg`),
    renderBadgeSvg({ label, sublabel, theme: "dark", isPick }),
  );
  written++;
}

console.log(
  `[badges] wrote ${written} badges to public/badges in ${Date.now() - t0}ms (editors picks: ${picks}, verified: ${verified}, featured: ${written - picks - verified})`,
);
