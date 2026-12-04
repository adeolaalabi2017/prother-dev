/**
 * Client-side directory types, extracted from the retired /api/tools and
 * /api/search route handlers when the app moved to the static export.
 *
 * The static build pre-renders the directory and the client filters over
 * public/data/tools-index.json (built by scripts/build-static-data.ts);
 * these types are the shared contract for that index and its consumers.
 */
import type { Badge } from "@/lib/prother";

/** One directory row (GET /api/tools contract, kept verbatim). */
export type DirectoryRow = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string;
  pricing: { model: string; price: string | null; note: string | null };
  category: { slug: string; name: string; emoji: string };
  editorsPick: boolean;
  curated: boolean;
  badges: Badge;
  /** Uploaded logo image, when the listing has one (falls back to emoji). */
  logoUrl?: string | null;
  /** Present only when the listing has discussion (count > 0). */
  comments?: number;
  /** ISO date the tool was listed in the directory. */
  listedAt: string;
  reviews: { count: number };
};

/** One scored search hit (GET /api/search contract, kept verbatim). */
export type SearchToolHit = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string;
  logoUrl?: string | null;
  editorsPick: boolean;
  pricing: { model: string; price: string | null };
  category: { slug: string; name: string; emoji: string };
};

export type SearchCategoryHit = {
  slug: string;
  name: string;
  emoji: string;
  count: number;
};

export type SearchPostHit = {
  slug: string;
  title: string;
  excerpt: string;
  coverEmoji: string;
  coverGradient: string;
  category: string;
  readingMinutes: number;
};

export type SearchResponse = {
  q: string;
  tools: SearchToolHit[];
  categories: SearchCategoryHit[];
  posts: SearchPostHit[];
  counts: { tools: number; posts: number };
};
