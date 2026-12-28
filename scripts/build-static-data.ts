/**
 * Build-time data pipeline for the static export (`bun run static:build`).
 *
 * Stages:
 *  1. `wrangler d1 export prother --remote` -> db/static-d1.sql (skipped when
 *     the dump exists and --refresh is not passed; the dump is gitignored
 *     because prod dumps hold live credentials - deploy workflows always
 *     export fresh).
 *  2. Load the dump into db/static.db (better-sqlite3). src/lib/d1/client.ts
 *     binds this file when STATIC_DATA=1 so the whole drizzle read layer
 *     serves pages unchanged during `next build`.
 *  3. Emit public/data/tools-index.json - the client-side directory/search
 *     index replacing GET /api/tools and /api/search at runtime.
 *
 * Fails hard on empty or missing tables: a silent empty snapshot would
 * pre-render 900 empty pages and ship them to prod.
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DUMP = path.join(ROOT, "db", "static-d1.sql");
const SQLITE = path.join(ROOT, "db", "static.db");
const INDEX_OUT = path.join(ROOT, "public", "data", "index.json");

const { default: Database } = await import("better-sqlite3");

// ── 1. Snapshot (wrangler d1 export) ─────────────────────────────────────
if (process.argv.includes("--refresh") || !existsSync(DUMP)) {
  console.log("[static-data] exporting prod D1 snapshot (wrangler)...");
  execSync(
    "bunx wrangler d1 export prother --remote --output db/static-d1.sql",
    { stdio: "inherit", cwd: ROOT },
  );
} else {
  console.log("[static-data] reusing existing db/static-d1.sql (pass --refresh to re-export)");
}

// ── 2. Load into db/static.db ────────────────────────────────────────────
mkdirSync(path.dirname(SQLITE), { recursive: true });
rmSync(SQLITE, { force: true });
const db = new Database(SQLITE);
const dump = await import("node:fs").then((fs) => fs.promises.readFile(DUMP, "utf8"));
db.exec(dump);

// ── Sanity checks ────────────────────────────────────────────────────────
const one = (sql: string) => db.prepare(sql).get() as Record<string, unknown>;
const counts = {
  tools: one("SELECT COUNT(*) AS n FROM tools").n as number,
  categories: one("SELECT COUNT(*) AS n FROM categories").n as number,
  posts: one("SELECT COUNT(*) AS n FROM posts").n as number,
  settings: one("SELECT COUNT(*) AS n FROM site_settings").n as number,
  liveTools: one("SELECT COUNT(*) AS n FROM tools WHERE status = 'live'").n as number,
};
console.log("[static-data] snapshot counts:", counts);
for (const [k, min] of [
  ["tools", 1],
  ["categories", 1],
  ["settings", 1],
] as const) {
  if (counts[k] < min) {
    console.error(`[static-data] FATAL: ${k} count is ${counts[k]} - snapshot is empty or partial`);
    process.exit(1);
  }
}

// ── 2b. Compare feature supplement ───────────────────────────────────────
// Several high-traffic tools ship an empty features_json in prod D1 (the
// editorial pipeline has not filled the row), which pre-renders hollow
// /compare VS pages: mostly "-" cells that Google reads as thin content.
// db/compare-features.json fills those rows with verified specs at build
// time. It also adds missing axes a cross-category comparison needs (for
// example AI-model axes for Midjourney). Only keys the source row does not
// already carry are added, so it never clobbers real editorial data; drop a
// key once the source row carries it.
const OVERLAY = path.join(ROOT, "db", "compare-features.json");
if (existsSync(OVERLAY)) {
  const overlay = JSON.parse(
    readFileSync(OVERLAY, "utf8"),
  ) as Record<string, Record<string, string>>;
  let patched = 0;
  for (const [slug, features] of Object.entries(overlay)) {
    if (slug.startsWith("_") || !features || Object.keys(features).length === 0) continue;
    const row = db
      .prepare("SELECT features_json FROM tools WHERE slug = ?")
      .get(slug) as { features_json: string | null } | undefined;
    if (!row) continue;
    let existing: Record<string, unknown> = {};
    try {
      existing = JSON.parse(row.features_json || "{}");
    } catch {
      existing = {};
    }
    let changed = false;
    for (const [key, value] of Object.entries(features)) {
      if (typeof existing[key] === "string" && String(existing[key]).trim() !== "") continue;
      existing[key] = value;
      changed = true;
    }
    if (!changed) continue;
    db.prepare("UPDATE tools SET features_json = ? WHERE slug = ?").run(
      JSON.stringify(existing),
      slug,
    );
    patched++;
  }
  console.log(`[static-data] compare-features supplement patched ${patched} tool(s)`);
}

// ── 3. Client search/directory index (public/data/index.json) ───────────
// Mirrors the DirectoryRow/SerpToolRow/SearchResponse fields the client
// surfaces render. One ~140KB file serves tools-directory filtering, the
// hero search, the tool explorer, and trending strips at runtime; the
// retired /api/tools, /api/search and /api/trending become this artifact.
// Keep it lean: 250 tools x ~500B is the whole search payload.
type IndexRow = {
  slug: string;
  name: string;
  tagline: string;
  /** Truncated to 400 chars: enough for client-side token scoring. */
  description: string;
  emoji: string;
  gradient: string;
  logoUrl: string | null;
  editorsPick: boolean;
  curated: boolean;
  pinned: boolean;
  claimed: boolean;
  hasApi: boolean;
  pricingModel: string;
  startingPrice: string | null;
  pricingNote: string | null;
  category: { slug: string; name: string; emoji: string };
  tags: string[];
  listedAt: string;
  rating: number | null;
  reviewCount: number;
  commentCount: number;
};

const rows = db
  .prepare(
    `SELECT t.slug, t.name, t.tagline, t.description, t.logo_emoji AS emoji, t.logo_gradient AS gradient,
            t.logo_url AS logoUrl,
            t.editors_pick AS editorsPick, t.curated, t.pinned, t.claimed, t.has_api AS hasApi,
            t.pricing_model AS pricingModel, t.starting_price AS startingPrice,
            t.pricing_note AS pricingNote,
            t.pricing_model AS pricingModel, t.starting_price AS startingPrice,
            t.pricing_note AS pricingNote,
            t.tags_json AS tagsJson, t.created_at AS createdAtMs,
            t.rating_sum_x100 AS ratingSumX100, t.review_count AS reviewCount,
            t.comment_count AS commentCount,
            c.slug AS catSlug, c.name AS catName, c.emoji AS catEmoji
       FROM tools t
  LEFT JOIN categories c ON c.id = t.category_id
      WHERE t.status = 'live'
      ORDER BY t.pinned DESC, t.editors_pick DESC, t.curated DESC, t.created_at DESC`,
  )
  .all() as Array<Record<string, unknown>>;

function parseArr(raw: unknown): string[] {
  if (typeof raw !== "string" || !raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

const indexRows: IndexRow[] = rows.map((r) => ({
  slug: String(r.slug),
  name: String(r.name),
  tagline: String(r.tagline ?? ""),
  description: String(r.description ?? "").slice(0, 400),
  emoji: String(r.emoji ?? ""),
  gradient: String(r.gradient ?? ""),
  logoUrl: r.logoUrl ? String(r.logoUrl) : null,
  editorsPick: Boolean(r.editorsPick),
  curated: Boolean(r.curated),
  pinned: Boolean(r.pinned),
  claimed: Boolean(r.claimed),
  hasApi: Boolean(r.hasApi),
  pricingModel: String(r.pricingModel ?? "free"),
  startingPrice: r.startingPrice ? String(r.startingPrice) : null,
  pricingNote: r.pricingNote ? String(r.pricingNote) : null,
  category: {
    slug: String(r.catSlug ?? ""),
    name: String(r.catName ?? ""),
    emoji: String(r.catEmoji ?? ""),
  },
  tags: parseArr(r.tagsJson),
  listedAt: new Date(Number(r.createdAtMs)).toISOString(),
  rating:
    Number(r.reviewCount) > 0
      ? Number(r.ratingSumX100) / 100 / Number(r.reviewCount)
      : null,
  reviewCount: Number(r.reviewCount ?? 0),
  commentCount: Number(r.commentCount ?? 0),
}));

// Category hits (SearchCategoryHit shape): count ALL tools per category,
// mirroring the retired d1Search count semantics.
const catRows = db
  .prepare(
    `SELECT c.slug, c.name, c.emoji, c.sort_order AS sortOrder,
            (SELECT COUNT(*) FROM tools t WHERE t.category_id = c.id) AS count
       FROM categories c ORDER BY c.sort_order`,
  )
  .all() as Array<Record<string, unknown>>;
const categories = catRows.map((c) => ({
  slug: String(c.slug),
  name: String(c.name),
  emoji: String(c.emoji),
  count: Number(c.count ?? 0),
}));

// Published posts (SearchPostHit shape + publishedAt for sorting).
const postRows = db
  .prepare(
    `SELECT slug, title, excerpt, cover_emoji AS coverEmoji,
            cover_gradient AS coverGradient, category, reading_minutes AS readingMinutes,
            published_at AS publishedAt
       FROM posts WHERE status = 'published'
      ORDER BY published_at DESC, created_at DESC`,
  )
  .all() as Array<Record<string, unknown>>;
const posts = postRows.map((p) => ({
  slug: String(p.slug),
  title: String(p.title),
  excerpt: String(p.excerpt ?? ""),
  coverEmoji: String(p.coverEmoji ?? ""),
  coverGradient: String(p.coverGradient ?? ""),
  category: String(p.category ?? ""),
  readingMinutes: Number(p.readingMinutes ?? 0),
  publishedAt: p.publishedAt ? Number(p.publishedAt) : null,
}));

// Build-time trending: 7-day and 30-day page views over /tools/<slug>
// paths (page_view_daily), highest first. The retired /api/trending
// computed an engagement score per request; views per window is the honest
// static approximation, refreshed every deploy.
const trendWindow = (days: number): Array<{ slug: string; views: number }> => {
  const cutoff = new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
  const rv = db
    .prepare(
      `SELECT path, SUM(views) AS views
         FROM page_view_daily
        WHERE day >= ? AND path LIKE '/tools/%'
     GROUP BY path ORDER BY views DESC LIMIT 12`,
    )
    .all(cutoff) as Array<{ path: string; views: number }>;
  return rv
    .map((r) => ({
      slug: r.path.replace(/^\/tools\//, ""),
      views: Number(r.views ?? 0),
    }))
    .filter((r) => indexRows.some((t) => t.slug === r.slug));
};

const index = {
  tools: indexRows,
  categories,
  posts,
  trending: {
    week: trendWindow(7),
    month: trendWindow(30),
  },
};

mkdirSync(path.dirname(INDEX_OUT), { recursive: true });
writeFileSync(INDEX_OUT, JSON.stringify(index));
console.log(
  `[static-data] wrote ${indexRows.length} tools, ${categories.length} categories, ` +
    `${posts.length} posts, trending week=${index.trending.week.length}/month=${index.trending.month.length} ` +
    `to public/data/index.json (${(Buffer.byteLength(JSON.stringify(index)) / 1024).toFixed(0)} KB)`,
);

// ── 4. Site settings for client chrome (public/data/site.json) ─────────
// The header/footer/hero read CMS-managed copy client-side; the retired
// /api/site becomes this one static fetch.
const settingsRows = db
  .prepare("SELECT key, value FROM site_settings")
  .all() as Array<{ key: string; value: string }>;
const settings = Object.fromEntries(
  settingsRows.map((r) => [
    r.key,
    // Editor uploads served from the retired media route have no static
    // counterpart; empty values fall back to the committed brand assets.
    r.value.startsWith("/api/") ? "" : r.value,
  ]),
);
const SITE_OUT = path.join(ROOT, "public", "data", "site.json");
writeFileSync(
  SITE_OUT,
  JSON.stringify({
    settings,
    stats: {
      tools: counts.liveTools,
      categories: counts.categories,
      reviews: one("SELECT COUNT(*) AS n FROM reviews").n,
      comments: one("SELECT COUNT(*) AS n FROM comments").n,
    },
  }),
);
console.log(
  `[static-data] wrote ${Object.keys(settings).length} settings to public/data/site.json`,
);

db.close();
