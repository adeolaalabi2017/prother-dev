import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/components/prother/categories";
import { POPULAR_SHOWDOWNS } from "@/lib/showdowns";
import { ToolLogo } from "@/components/prother/tool-logo";
import { createServerConvexClient } from "@/lib/convex";
import { shadowCompareCategories } from "@/lib/data";

/**
 * /compare - landing hub for the comparison feature.
 *
 * Static export: the per-category matrices (and pairwise VS pages) are
 * prerendered at /compare/[category]; this landing carries the category
 * grid and the curated showdown list as real links. The interactive
 * matrix picker (which needed GET /api/compare/matrix) is retired.
 */

export const metadata: Metadata = {
  title: "Compare AI tools by category | Prother",
  description:
    "Pick a category, choose 2 to 4 AI tools, and see pricing, ratings, API access, and the features that matter side by side.",
  keywords: [
    "compare AI tools",
    "AI tool comparison",
    "AI tools directory",
    "AI tools",
  ],
  alternates: { canonical: "/compare" },
  openGraph: {
    title: "Compare AI tools by category | Prother",
    description:
      "Pick a category, choose 2 to 4 AI tools, and see pricing, ratings, API access, and the features that matter side by side.",
    siteName: "Prother",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compare AI tools by category | Prother",
    description:
      "Pick a category, choose 2 to 4 AI tools, and see pricing, ratings, API access, and the features that matter side by side.",
  },
};

/** Snapshot-backed categories (never throws: [] on failure). */
async function getCategories(): Promise<
  { slug: string; name: string; emoji: string; toolCount: number }[]
> {
  try {
    return await shadowCompareCategories(createServerConvexClient()!);
  } catch {
    return [];
  }
}

export default async function ComparePage() {
  let categories: {
    slug: string;
    name: string;
    emoji: string;
    toolCount: number;
  }[] = [];
  // The static CATEGORIES list defines which landing pages exist; the
  // snapshot only supplies live tool counts. Without this merge a category
  // whose count query comes back short silently loses its /compare/<slug>
  // page and its sitemap entry. See src/app/compare/[category]/page.tsx for
  // the same helper.
  const liveCats = await getCategories();
  const byslug = new Map(liveCats.map((c) => [c.slug, c]));
  categories = CATEGORIES.map(
    (c) =>
      byslug.get(c.slug) ?? {
        slug: c.slug,
        name: c.name,
        emoji: c.emoji,
        toolCount: 0,
      },
  );

  return (
    <div className="bg-ink pb-16 text-white md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <header>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-white/60">
            <span aria-hidden className="h-px w-6 bg-ember" />
            Compare
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-white sm:text-5xl">
            Compare AI tools by <span className="text-ember">feature.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            Pick a category to see its top tools compared side by side on
            pricing, ratings, API access, and the features that matter.
          </p>
        </header>

        {/* Real links into the prerendered per-category comparison pages */}
        {categories.length > 0 && (
          <nav aria-label="Compare by category" className="mt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">
              Start a comparison by category
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/compare/${c.slug}`}
                    className="group flex h-full flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-ember/40 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-2 text-base font-semibold text-white transition-colors group-hover:text-ember">
                      {c.name}
                    </span>
                    <span className="font-mono text-xs text-white/55">
                      {c.toolCount} tools
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* How the comparisons are built: honest data provenance */}
        <section
          aria-label="How these comparisons are built"
          className="mt-14 max-w-3xl border-t border-white/10 pt-10"
        >
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            How these comparisons are built
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-white/70">
            <p>
              Every tool in a comparison comes from the Prother directory, where
              pricing is checked against the provider rather than copied from
              marketing pages, and feature claims are tied to the tool's
              verified listing. When a listing carries a Verified badge, it
              means the maker confirmed the details themselves.
            </p>
            <p>
              The tables hold no paid placement: ranking comes from community
              signals such as pins, editor picks, and ratings, not from anyone's
              budget. If two tools tie on the facts, the page says so instead of
              inventing a winner.
            </p>
            <p>
              Data freshness follows the directory: pricing strings carry the
              date they were last checked on each tool's page, and the
              comparison matrix re-reads those listings on every build. When a
              provider changes its plan, the listing (and every table built on
              it) updates at the next refresh rather than silently drifting.
            </p>
          </div>
        </section>

        {/* Popular Head-to-Head Showdowns */}
        <section aria-label="Popular Head-to-Head Showdowns" className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-ember font-semibold">
                HEAD-TO-HEAD SHOWDOWNS
              </div>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Popular side-by-side comparisons
              </h2>
            </div>
            <span className="font-mono text-xs text-white/45">
              {POPULAR_SHOWDOWNS.length} curated matchups
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_SHOWDOWNS.map((s) => (
              <Link
                key={s.slug}
                href={`/compare/${s.slug}`}
                className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#0c0d10] p-4 transition-all duration-200 hover:border-ember/40 hover:bg-white/[0.035] hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-white/45 uppercase">
                  <span>{s.categoryName}</span>
                  <span className="font-semibold text-ember">VS</span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ToolLogo slug={s.toolA} name={s.toolA} size="sm" />
                    <span className="truncate text-sm font-semibold text-white">
                      {s.title.split(" vs ")[0]}
                    </span>
                  </div>

                  <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white/70">
                    VS
                  </span>

                  <div className="flex min-w-0 items-center justify-end gap-2.5 text-right">
                    <span className="truncate text-sm font-semibold text-white">
                      {s.title.split(" vs ")[1]}
                    </span>
                    <ToolLogo slug={s.toolB} name={s.toolB} size="sm" />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-white/50">
                  <span>Full feature diff & specs</span>
                  <span className="font-mono text-ember transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
