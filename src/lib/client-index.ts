/**
 * Client-side data engine for the static export.
 *
 * The retired /api/tools, /api/search and /api/trending route handlers are
 * replaced by one lazy-fetched build artifact (public/data/index.json,
 * produced by scripts/build-static-data.ts) plus the filter/sort/search
 * logic below, which mirrors the retired server semantics (d1Directory +
 * d1Search in src/lib/d1/queries2.ts) so results and ordering are the same
 * shapes the pre-rendered pages were built from.
 *
 * Pure functions + one module-level fetch cache: no React, so any client
 * surface (tools directory, hero search, tool explorer) can share it.
 */
import { matchTokens, relevanceScore, tokenize } from "@/lib/search-score";
import type {
  DirectoryRow,
  SearchResponse,
} from "@/lib/directory-types";

export type IndexTool = {
  slug: string;
  name: string;
  tagline: string;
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

export type IndexCategory = {
  slug: string;
  name: string;
  emoji: string;
  count: number;
};

export type IndexPost = {
  slug: string;
  title: string;
  excerpt: string;
  coverEmoji: string;
  coverGradient: string;
  category: string;
  readingMinutes: number;
  publishedAt: number | null;
};

export type IndexData = {
  tools: IndexTool[];
  categories: IndexCategory[];
  posts: IndexPost[];
  trending: { week: Array<{ slug: string; views: number }>; month: Array<{ slug: string; views: number }> };
};

let cache: IndexData | null = null;
let inflight: Promise<IndexData> | null = null;

/** One lazy fetch per session, shared by every consumer. */
export function loadIndex(): Promise<IndexData> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch("/data/index.json")
      .then((r) => {
        if (!r.ok) throw new Error(`index.json ${r.status}`);
        return r.json() as Promise<IndexData>;
      })
      .then((d) => {
        cache = d;
        return d;
      })
      .catch((e) => {
        inflight = null;
        throw e;
      });
  }
  return inflight;
}

// ── Directory (mirrors d1Directory) ──────────────────────────────────────

export type DirectoryArgs = {
  categorySlug: string | null;
  q: string | null;
  pricing: string | null;
  tag: string | null;
  sort: "featured" | "newest" | "top-rated" | "trending";
  page: number;
  pageSize: number;
};

function toRow(t: IndexTool): DirectoryRow {
  const editorsPick = t.editorsPick;
  const curated = t.curated;
  return {
    slug: t.slug,
    name: t.name,
    tagline: t.tagline,
    emoji: t.emoji,
    gradient: t.gradient,
    pricing: { model: t.pricingModel, price: t.startingPrice, note: t.pricingNote },
    category: t.category,
    editorsPick,
    curated,
    badges: {
      editorsPick,
      curated,
      unclaimed: !t.claimed,
      hasApi: t.hasApi,
      openSource: t.pricingModel === "open_source",
    },
    logoUrl: t.logoUrl,
    ...(t.commentCount > 0 ? { comments: t.commentCount } : {}),
    listedAt: t.listedAt,
    reviews: { count: t.reviewCount },
  };
}

function avgRating(t: IndexTool): number | null {
  return t.reviewCount > 0 ? t.rating : null;
}

function trendingScore(t: IndexTool): number {
  return t.commentCount * 3 + t.reviewCount * 5.5;
}

/**
 * Filter + sort + paginate the baked catalog. Ordering matches the retired
 * server: featured = pinned → pick → curated → newest; top-rated puts
 * unrated listings last; trending = engagement score.
 */
export function directoryRows(
  tools: IndexTool[],
  args: DirectoryArgs,
): { rows: DirectoryRow[]; total: number; page: number; pages: number } {
  const { categorySlug, q, pricing, tag, sort, page, pageSize } = args;
  const safePageSize = Math.min(Math.max(1, pageSize), 48);
  const safePage = Math.min(Math.max(1, page), 100);
  const qTokens = q ? tokenize(q) : [];
  const tagsJoin = (t: IndexTool) => t.tags.join("|");
  const isSearchOrTag = qTokens.length > 0 || Boolean(tag);

  let matching = tools.filter((t) => {
    if (categorySlug && t.category.slug !== categorySlug) return false;
    if (pricing && t.pricingModel !== pricing) return false;
    if (tag && !tagsJoin(t).toLowerCase().includes(tag.toLowerCase())) return false;
    if (
      qTokens.length > 0 &&
      !matchTokens([t.name, t.tagline, t.tags.join(" "), t.description], qTokens)
    )
      return false;
    return true;
  });

  const created = (a: IndexTool, b: IndexTool) =>
    new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();

  if (sort === "newest") {
    matching = [...matching].sort((a, b) => created(a, b));
  } else if (sort === "top-rated") {
    matching = [...matching].sort((a, b) => {
      const aa = avgRating(a);
      const bb = avgRating(b);
      if (aa == null && bb == null) return created(a, b);
      if (aa == null) return 1;
      if (bb == null) return -1;
      return bb - aa || created(a, b);
    });
  } else if (sort === "trending") {
    matching = [...matching].sort(
      (a, b) => trendingScore(b) - trendingScore(a) || created(a, b),
    );
  } else {
    // featured: relevance first when searching, then the canonical order
    // (pinned → Editor's Pick → curated → newest). The baked index is
    // already in that order, so a stable sort on relevance preserves it.
    if (qTokens.length > 0) {
      const scored = matching.map((t) => ({
        t,
        s: relevanceScore(qTokens, {
          name: t.name,
          tagline: t.tagline,
          tags: t.tags.join(" "),
          description: t.description,
        }),
      }));
      scored.sort((a, b) => b.s - a.s);
      matching = scored.map((x) => x.t);
    }
  }

  const total = matching.length;
  const pages = Math.max(1, Math.ceil(total / safePageSize));
  const rows = matching
    .slice((safePage - 1) * safePageSize, safePage * safePageSize)
    .map(toRow);
  return { rows, total, page: safePage, pages };
}

// ── Search (mirrors d1Search: scored tools + category + post hits) ───────

export function searchResponse(data: IndexData, q: string): SearchResponse {
  const tokens = tokenize(q);
  if (!q || tokens.length === 0) {
    return {
      q,
      tools: [],
      categories: [],
      posts: [],
      counts: { tools: data.tools.length, posts: data.posts.length },
    };
  }

  const toolHits = data.tools
    .filter((t) =>
      matchTokens(
        [t.name, t.tagline, t.tags.join(" "), t.description, t.category.name, t.category.slug],
        tokens,
      ),
    )
    .map((t) => ({
      t,
      score: relevanceScore(tokens, {
        name: t.name,
        tagline: t.tagline,
        tags: t.tags.join(" "),
        description: t.description,
      }),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.t.editorsPick) - Number(a.t.editorsPick) ||
        new Date(b.t.listedAt).getTime() - new Date(a.t.listedAt).getTime(),
    )
    .slice(0, 10)
    .map(({ t }) => ({
      slug: t.slug,
      name: t.name,
      tagline: t.tagline,
      emoji: t.emoji,
      gradient: t.gradient,
      logoUrl: t.logoUrl,
      editorsPick: t.editorsPick,
      pricing: { model: t.pricingModel, price: t.startingPrice },
      category: t.category,
    }));

  const categoryHits = data.categories
    .filter((c) => matchTokens([c.name, c.slug], tokens))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  const postHits = data.posts
    .filter((p) => matchTokens([p.title, p.excerpt], tokens))
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      coverEmoji: p.coverEmoji,
      coverGradient: p.coverGradient,
      category: p.category,
      readingMinutes: p.readingMinutes,
    }));

  return {
    q,
    tools: toolHits,
    categories: categoryHits,
    posts: postHits,
    counts: { tools: data.tools.length, posts: data.posts.length },
  };
}

/** Trending entries for a window, limited (mirrors /api/trending). */
export function trendingSlugs(
  data: IndexData,
  window: "week" | "month",
  limit: number,
): Array<{ slug: string; views: number }> {
  return (data.trending[window] ?? []).slice(0, limit);
}
