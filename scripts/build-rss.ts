/**
 * Build-time replacement for the retired GET /api/rss route.
 *
 * Writes public/rss.xml: RSS 2.0 journal feed over the published posts in
 * db/static.db (same item shape as shadowRssPosts/d1RssPosts: latest 30
 * published posts, sorted by published_at desc). The layout metadata and
 * footer already point at /rss.xml.
 *
 * Run: bun run scripts/build-rss.ts
 */
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
// bun auto-loads .env.local (dev URL); the static export must always point
// at the production origin, so localhost values are ignored here.
const RAW_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "";
const SITE_URL =
  RAW_SITE_URL && !/localhost|127\.0\.0\.1/.test(RAW_SITE_URL)
    ? RAW_SITE_URL
    : "https://prother.dev";
const LIMIT = 30;

const { default: Database } = await import("better-sqlite3");

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

if (!existsSync(path.join(ROOT, "db", "static.db"))) {
  throw new Error("[rss] db/static.db missing: run scripts/build-static-data.ts first");
}

const db = new Database(path.join(ROOT, "db", "static.db"), { readonly: true });

type Row = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published_at: number | null;
  updated_at: number;
};

// d1RssPosts sorts by publishedAt desc (null sorts last) and takes 30.
const posts = (
  db
    .prepare(
      `SELECT slug, title, excerpt, category, published_at, updated_at
       FROM posts WHERE status = 'published'
       ORDER BY (published_at IS NULL), published_at DESC
       LIMIT ${LIMIT}`,
    )
    .all() as Row[]
).map((p) => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  category: p.category,
  publishedAt: p.published_at != null ? new Date(p.published_at) : null,
  updatedAt: new Date(p.updated_at),
}));

if (posts.length === 0) {
  throw new Error("[rss] no published posts: refusing to write an empty feed");
}

const origin = SITE_URL;

const items = posts
  .map((p) => {
    // Real article route - the legacy /?post= overlay canonicalizes here.
    const link = `${origin}/journal/${encodeURIComponent(p.slug)}`;
    return `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="false">${esc(`prother-post-${p.slug}`)}</guid>
      <pubDate>${(p.publishedAt ?? p.updatedAt).toUTCString()}</pubDate>
      <description>${esc(p.excerpt)}</description>
      <category>${esc(p.category)}</category>
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Prother Journal · AI tool discovery</title>
    <link>${esc(origin)}</link>
    <description>Notes on finding, comparing, and choosing AI tools: reviews, directories, and ecosystem data from the Prother Journal.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <ttl>1440</ttl>
    <atom:link href="${esc(`${origin}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

const OUT = path.join(ROOT, "public", "rss.xml");
writeFileSync(OUT, xml);
console.log(`[rss] wrote public/rss.xml (${posts.length} items, ${(xml.length / 1024).toFixed(1)} KB)`);
