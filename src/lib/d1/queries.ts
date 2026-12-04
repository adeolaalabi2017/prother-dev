/**
 * D1 read ports of the hottest Convex queries (migration wave 1).
 * Same return shapes as convex/tools.ts homepage + convex/site.ts get so
 * src/lib/data.ts can swap backends without touching callers.
 */
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { getD1 } from "./client";
import { kvCached } from "./kv-cache";
import { categories, tools, siteSettings } from "./schema";
import { INTENTS } from "@/lib/intents";

// D1 bills count(*) one row per match, so aggregates over `tools` get cached.
const AGGREGATE_TTL_SEC = 600;

/** Escape LIKE wildcards so a tag like `open_source` matches literally. */
function escapeLike(s: string): string {
  return s.replace(/[\\%_]/g, (c) => `\\${c}`);
}

function parseArr(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}


/** Sanitize a setting for the current runtime: editor uploads served from
 *  the retired media route have no static counterpart, and empty values
 *  make consumers fall back to the committed brand assets. */
function settingValue(key: string, value: string): string {
  if (process.env.STATIC_DATA === "1" && value.startsWith("/api/")) return "";
  return value;
}

/** Settings only, for per-render callers that show no stats (one row per key). */
export async function d1SiteSettings(): Promise<Record<string, string> | null> {
  const db = await getD1();
  if (!db) return null;
  const rows = await db.select().from(siteSettings);
  // Empty local preview D1 (workerd) must fall back to Convex; real D1 has rows.
  if (rows.length === 0) return null;
  return Object.fromEntries(rows.map((r) => [r.key, settingValue(r.key, r.value)]));
}

export async function d1SiteGet(): Promise<{
  settings: Record<string, string>;
  stats: { tools: number; categories: number; reviews: number; comments: number };
} | null> {
  const db = await getD1();
  if (!db) return null;
  // Settings stay fresh so editor saves show at once; only the counts are cached.
  const [settingsRows, counts] = await Promise.all([
    db.select().from(siteSettings),
    kvCached("d1:v1:site-counts", AGGREGATE_TTL_SEC, async () => {
      const [toolCount, catCount] = await Promise.all([
        db.select({ n: sql<number>`count(*)` }).from(tools).where(eq(tools.status, "live")),
        db.select({ n: sql<number>`count(*)` }).from(categories),
      ]);
      const nTools = Number(toolCount[0]?.n ?? 0);
      const nCats = Number(catCount[0]?.n ?? 0);
      // Empty local preview D1 (workerd) must fall back to Convex; real D1 has rows.
      if (nTools === 0 && nCats === 0) return null;
      return { tools: nTools, categories: nCats };
    }),
  ]);
  if (!counts) return null;
  return {
    settings: Object.fromEntries(settingsRows.map((r) => [r.key, settingValue(r.key, r.value)])),
    stats: {
      tools: counts.tools,
      categories: counts.categories,
      reviews: 0,
      comments: 0,
    },
  };
}

/**
 * Live tool count per category id, cached. One group-by every TTL replaces a
 * count(*) per tool page and the compare page's load of every live tool id.
 * Kept in KV rather than a stored column: tools are written from the admin,
 * moderation and community paths plus raw-SQL sync scripts, so a column
 * would drift.
 */
export async function d1LiveCountsByCategory(): Promise<Record<string, number> | null> {
  const db = await getD1();
  if (!db) return null;
  return kvCached("d1:v1:category-counts", AGGREGATE_TTL_SEC, async () => {
    const rows = await db
      .select({ categoryId: tools.categoryId, n: sql<number>`count(*)` })
      .from(tools)
      .where(eq(tools.status, "live"))
      .groupBy(tools.categoryId);
    if (rows.length === 0) return null;
    return Object.fromEntries(rows.map((r) => [r.categoryId, Number(r.n)]));
  });
}

export async function d1Homepage() {
  return kvCached("d1:v1:homepage", AGGREGATE_TTL_SEC, loadHomepage);
}

async function loadHomepage(): Promise<{
  counts: { slug: string; count: number }[];
  picks: {
    slug: string;
    name: string;
    tagline: string;
    description?: string | null;
    logoEmoji: string;
    logoGradient: string;
    logoUrl: string | null;
    pricingModel: string;
    startingPrice?: string | null;
    pricingNote?: string | null;
    hasApi?: boolean;
    githubUrl?: string | null;
    tags?: string[];
    curated?: boolean;
    claimed?: boolean;
    category: { slug: string; name: string; emoji: string };
  }[];
  tagCounts: Record<string, number>;
} | null> {
  const db = await getD1();
  if (!db) return null;
  // Aggregate in SQL. This used to load every live tool row (all columns,
  // descriptions included) to count categories and tags and keep 6 picks,
  // which made the homepage the most CPU-expensive route on the Worker.
  const intentTags = [...new Set(INTENTS.map((i) => i.tag.toLowerCase()))];
  const [catRows, catCounts, tagRows, pickRows] = await Promise.all([
    db.select().from(categories).orderBy(asc(categories.sortOrder)),
    db
      .select({ categoryId: tools.categoryId, n: sql<number>`count(*)` })
      .from(tools)
      .where(eq(tools.status, "live"))
      .groupBy(tools.categoryId),
    // One pass over the live tools, one case-insensitive substring match per
    // intent tag. This is the same rule the /tools?tag= filter applies
    // (ciContains in queries2.ts), so a card's count equals the list it links
    // to. An exact-tag count undercounted (agents 14 vs 31 in the list).
    db.all<Record<string, number | null>>(sql`
      SELECT ${sql.join(
        intentTags.map(
          (tag, i) =>
            sql`sum(CASE WHEN lower(tags_json) LIKE ${`%${escapeLike(tag)}%`} ESCAPE '\\' THEN 1 ELSE 0 END) AS ${sql.raw(`t${i}`)}`,
        ),
        sql`, `,
      )}
      FROM tools
      WHERE status = 'live'
        AND json_valid(tags_json)
        AND json_type(tags_json) = 'array'
    `),
    db
      .select()
      .from(tools)
      .where(and(eq(tools.status, "live"), eq(tools.editorsPick, 1)))
      .orderBy(desc(tools.pinned), desc(tools.createdAt))
      .limit(6),
  ]);
  const totalLive = catCounts.reduce((sum, r) => sum + Number(r.n), 0);
  if (totalLive === 0) return null;
  const catById = new Map(catRows.map((c) => [c.id, c]));
  const countByCat = new Map(catCounts.map((r) => [r.categoryId, Number(r.n)]));
  const bySlug = new Map<string, number>(
    catRows.map((c) => [c.slug, countByCat.get(c.id) ?? 0]),
  );
  const tagCounts = new Map<string, number>();
  const tagRow = tagRows[0] ?? {};
  intentTags.forEach((tag, i) => tagCounts.set(tag, Number(tagRow[`t${i}`] ?? 0)));
  const picks = pickRows
    .filter((t) => catById.has(t.categoryId))
    .map((t) => {
      const cat = catById.get(t.categoryId)!;
      return {
        slug: t.slug,
        name: t.name,
        tagline: t.tagline,
        description: t.description,
        logoEmoji: t.logoEmoji,
        logoGradient: t.logoGradient,
        logoUrl: t.logoUrl,
        pricingModel: t.pricingModel,
        startingPrice: t.startingPrice,
        pricingNote: t.pricingNote,
        hasApi: t.hasApi === 1,
        githubUrl: t.githubUrl,
        tags: parseArr(t.tagsJson),
        curated: t.curated === 1,
        claimed: t.claimed === 1,
        category: { slug: cat.slug, name: cat.name, emoji: cat.emoji },
      };
    });
  return {
    counts: catRows.map((c) => ({ slug: c.slug, count: bySlug.get(c.slug) ?? 0 })),
    picks,
    tagCounts: Object.fromEntries(tagCounts),
  };
}

export async function d1CategoryDetail(slug: string) {
  const db = await getD1();
  if (!db) return null;
  const cat = (
    await db.select().from(categories).where(eq(categories.slug, slug)).limit(1)
  )[0];
  if (!cat) return { error: "category_not_found" as const };
  const inCat = await db
    .select()
    .from(tools)
    .where(and(eq(tools.status, "live"), eq(tools.categoryId, cat.id)))
    .orderBy(desc(tools.createdAt));
  return {
    category: {
      slug: cat.slug,
      name: cat.name,
      emoji: cat.emoji,
      features: parseArr(cat.featuresJson),
    },
    tools: inCat.map((t) => ({
      slug: t.slug,
      name: t.name,
      tagline: t.tagline,
      logoEmoji: t.logoEmoji,
      logoGradient: t.logoGradient,
      logoUrl: t.logoUrl,
      pricingModel: t.pricingModel,
      startingPrice: t.startingPrice,
      editorsPick: t.editorsPick === 1,
      curated: t.curated === 1,
    })),
  };
}
