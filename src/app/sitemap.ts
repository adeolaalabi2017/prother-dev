import type { MetadataRoute } from "next";
import { createServerConvexClient } from "@/lib/convex";
import { shadowSitemapData } from "@/lib/data";
import { CATEGORIES } from "@/components/prother/categories";
import { POPULAR_SHOWDOWNS } from "@/lib/showdowns";
import { TOPICS } from "@/lib/topics";

/**
 * Auto sitemap (PRD NFR: SEO - auto sitemaps). Metadata route, not a page.
 * Indexes: homepage, the dedicated routes (/tools, /journal, /about),
 * live tool deep-links (/tools/[slug] - Task 25),
 * category pages (/categories/[slug]), published journal posts (real
 * /journal/[slug] routes + legacy ?post=slug). Tools get
 * honest lastmod dates from their listing date; posts from
 * publishedAt/updatedAt. (/submit is a live editorial landing page, while
 * forums were retired with the static export; thread URLs are excluded in
 * that mode.)
 *
 * ORDER NOTE: the tool block follows the Convex index scan order, which
 * differs from the old SQLite rowid order - but the URL SET is identical
 * (verified during the cutover). Sitemap order is
 * non-contractual for crawlers, so this is whitelisted, not normalized.
 */
// Sitemap data changes only on deploy (new tools land via the data pipeline),
// so force-static serves both the Workers build (edge-cached immutable until
// the next deploy) and the static export. force-dynamic/revalidate are also
// unsupported with output: "export".
export const dynamic = "force-static";

/**
 * Slugs that are seeded fixtures or QA placeholders rather than real
 * products. They may still be `status: "live"` in the database, so they must
 * be filtered here - a sitemap entry is an explicit "index this" signal and
 * the fastest way to get a junk page indexed.
 *
 * Delete a slug from this list once its database row is actually removed.
 */
const EXCLUDED_SLUGS = new Set(["vorflux-test-2"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prother.dev";

  // Convex-only (SEO cutover complete): ISO strings satisfy lastModified.
  // Order is non-contractual for crawlers (SQLite rowid vs Convex index).
  const data = await shadowSitemapData(createServerConvexClient()!);
  return buildSitemap(base, {
    tools: data.tools
      .filter((t) => !EXCLUDED_SLUGS.has(t.slug))
      .map((t) => ({ slug: t.slug, createdAt: new Date(t.createdAt) })),
    // CATEGORIES is the source of truth for which category routes exist; the
    // Convex list only confirms they are live. Merging keeps a category in the
    // sitemap even if its count query comes back short.
    categories: CATEGORIES.map(
      (c) => data.categories.find((d) => d.slug === c.slug) ?? { slug: c.slug },
    ),
    posts: data.posts.map((p) => ({
      slug: p.slug,
      updatedAt: new Date(p.updatedAt),
      publishedAt: p.publishedAt,
    })),
    // Forum threads are dynamic app features; the static export has no
    // /forums pages, so the baked sitemap must not link them.
    threads:
      process.env.STATIC_DATA === "1"
        ? []
        : data.threads.map((t) => ({
            slug: t.slug,
            createdAt: new Date(t.createdAt),
            updatedAt: new Date(t.updatedAt),
          })),
  });
}

function buildSitemap(
  base: string,
  data: {
    tools: { slug: string; createdAt: Date }[];
    categories: { slug: string }[];
    posts: {
      slug: string;
      updatedAt: Date;
      publishedAt: Date | string | null;
    }[];
    threads: { slug: string; createdAt: Date; updatedAt: Date }[];
  },
): MetadataRoute.Sitemap {
  const liveToolSlugs = new Set(data.tools.map((t) => t.slug));
  const statics: MetadataRoute.Sitemap = [
    {
      url: base,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/tools`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/compare`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // Per-category comparison landings. These carry the actual comparison
    // table in server HTML; bare /compare is a picker with no content of its
    // own, so the deep pages are the ones worth indexing.
    ...data.categories.map((c) => ({
      url: `${base}/compare/${encodeURIComponent(c.slug)}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // Popular pairwise "VS" comparisons
    ...POPULAR_SHOWDOWNS
      .filter((s) => liveToolSlugs.has(s.toolA) && liveToolSlugs.has(s.toolB))
      .map((s) => ({
        url: `${base}/compare/${s.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    // Curated topic & intent hubs (programmatic SEO)
    {
      url: `${base}/topics`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...TOPICS.map((topic) => ({
      url: `${base}/topics/${encodeURIComponent(topic.slug)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/journal`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/best-ai-tools-december-2026`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/submit`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Tools live at their real /tools/[slug] routes (Task 25) - the /?tool=
  // overlay serves homepage HTML and canonicalizes there.
  const toolUrls: MetadataRoute.Sitemap = data.tools.map((t) => ({
    url: `${base}/tools/${encodeURIComponent(t.slug)}`,
    lastModified: t.createdAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Category browse pages (/categories/[slug] - Task 25).
  const categoryUrls: MetadataRoute.Sitemap = data.categories.map((c) => ({
    url: `${base}/categories/${encodeURIComponent(c.slug)}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Journal articles live at their real /journal/[slug] routes - the
  // /?post= overlay serves homepage HTML and canonicalizes there, so it
  // must NOT be listed as a separate URL.
  const postUrls: MetadataRoute.Sitemap = data.posts.map((p) => ({
    url: `${base}/journal/${encodeURIComponent(p.slug)}`,
    lastModified: p.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const forumUrls: MetadataRoute.Sitemap = data.threads.map((t) => ({
    url: `${base}/forums/${encodeURIComponent(t.slug)}`,
    lastModified: t.updatedAt ?? t.createdAt,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...statics, ...toolUrls, ...categoryUrls, ...postUrls, ...forumUrls];
}
