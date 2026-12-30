import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/prother/hero";
import { CategoryTicker } from "@/components/prother/category-ticker";
import { IntentPath } from "@/components/prother/intent-path";
import { TrendingStrip } from "@/components/prother/trending-strip";
import { CompareSection } from "@/components/prother/compare-section";
import { CATEGORIES } from "@/components/prother/categories";
import { EditorsPicks } from "@/components/prother/editors-picks";
import { cn } from "@/lib/utils";
import { CATEGORY_BLURBS } from "@/lib/category-blurbs";
import { createServerConvexClient } from "@/lib/convex";
import { shadowHomepage, shadowJournalList, shadowSite } from "@/lib/data";
import { safeJsonLd } from "@/lib/safe-json-ld";

/**
 * The landing page: search & discovery for the AI tools directory. Hero +
 * categories + Editor's Picks + trending; everything else lives on dedicated
 * routes (/tools, /categories, /journal, /about).
 *
 * Static export: every section renders once per deploy from the build-time
 * data snapshot (lib/d1/client.ts binds db/static.db). The legacy deep-link
 * metadata branches (?tool=, ?post=, ?compare=, ...) were retired with the
 * overlay stack - those entities all have real canonical routes now.
 */
export const metadata: Metadata = {
  title: { absolute: "Prother: AI Tools Directory & Comparisons" },
  description:
    "Prother is a curated AI tools directory for comparing AI models, agents, and developer tools. Honest pricing, verified specs, and side-by-side comparisons.",
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
  openGraph: {
    title: "Prother: AI Tools Directory & Comparisons",
    description:
      "Prother is a curated AI tools directory for comparing AI models, agents, and developer tools. Honest pricing, verified specs, and side-by-side comparisons.",
    siteName: "Prother",
    type: "website",
    images: [{ url: "/og/site.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prother: AI Tools Directory & Comparisons",
    description:
      "Prother is a curated AI tools directory for comparing AI models, agents, and developer tools. Honest pricing, verified specs, and side-by-side comparisons.",
    images: ["/og/site.png"],
  },
};

// ── Server data for the static sections ──────────────────────────────────

type HomepageBundle = Awaited<ReturnType<typeof shadowHomepage>>;

/**
 * One homepage bundle (category counts, tag counts, editor's picks) per render.
 * The three sections below all read from it, so it is fetched once: each extra
 * call meant another KV read and, on a cache miss, another D1 aggregate scan.
 * Null on failure; each section then falls back on its own.
 */
async function loadHomepageBundle(): Promise<HomepageBundle | null> {
  try {
    return await shadowHomepage(createServerConvexClient()!);
  } catch {
    return null;
  }
}

/** Live listing count per category slug (statuses other than live don't count). */
function liveCountByCategory(bundle: HomepageBundle | null): Map<string, number> {
  // Empty grid (0 counts) rather than 500 when the bundle failed.
  if (!bundle) return new Map();
  return new Map(
    bundle.counts.map((c: { slug: string; count: number }) => [c.slug, c.count]),
  );
}

/** Live tool count per tag, for the homepage intent cards. Empty on failure. */
function liveCountByTag(bundle: HomepageBundle | null): Record<string, number> {
  return (bundle?.tagCounts ?? {}) as Record<string, number>;
}

/** Up to 6 Editor's Picks: pinned first, then newest. */
function getEditorsPicks(bundle: HomepageBundle | null) {
  // Section hides when the bundle failed: the homepage never fails on a section query.
  type Pick = NonNullable<HomepageBundle>["picks"][number];
  return (bundle?.picks ?? []) as Array<Pick & { logoUrl?: string | null }>;
}

/** First sentence of a category blurb: the one-line hook on the grid card. */
function firstSentence(blurb: string): string {
  const m = blurb.match(/^[^.!?]+[.!?]/);
  return (m ? m[0] : blurb).trim();
}

// ── Sections (server-rendered) ───────────────────────────────────────────

/** Site copy KV & stats (CMS-managed frontend elements): blanks fall back in-code. */
async function getSiteData() {
  // Convex-only site settings (empty map on failure: never fail the page).
  try {
    const res = await shadowSite(createServerConvexClient()!);
    return { settings: res.settings, stats: res.stats };
  } catch {
    return { settings: {}, stats: null }; // the page never fails on a settings read
  }
}

/** Black display heading with the last word of each line in ember.
 *  Pass accent={false} for supporting sections: the ember word is a brand
 *  moment reserved for the hero and closing band, not every H2 on the page. */
function AccentHeading({
  text,
  className,
  accent = true,
}: {
  text: string;
  className?: string;
  accent?: boolean;
}) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  return (
    <h2 className={className}>
      {lines.map((line, li) => {
        const words = line.split(" ");
        const body = words.slice(0, -1).join(" ");
        const accentWord = words.at(-1) ?? "";
        return (
          <span key={li}>
            {li > 0 && <br />}
            {body ? `${body} ` : ""}
            {accent ? (
              <span className="text-ember">{accentWord}</span>
            ) : (
              accentWord
            )}
          </span>
        );
      })}
    </h2>
  );
}

function EngineeringStandards() {
  return (
    <section
      aria-label="Core Standards"
      className="border-y border-white/[0.08] bg-white/[0.015] py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group relative border-l-2 border-ember/60 pl-4 sm:pl-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-ember uppercase">
              <span>01 / INTEGRITY</span>
            </div>
            <h2 className="mt-2 text-base font-semibold text-white">
              Zero Pay-to-Play Rankings
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65 text-pretty">
              No sponsored top slots, launch-day manipulation, or affiliate
              bias. Placements reflect genuine developer adoption, utility, and
              verified reviews.
            </p>
          </div>

          <div className="group relative border-l-2 border-white/20 pl-4 transition-colors group-hover:border-ember sm:pl-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-white/60 uppercase">
              <span>02 / TELEMETRY</span>
            </div>
            <h2 className="mt-2 text-base font-semibold text-white">
              Production-Ready Specs
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65 text-pretty">
              Inspect context window sizes, API throughput, self-hosting
              requirements, and honest pricing tiers before introducing
              dependencies to your codebase.
            </p>
          </div>

          <div className="group relative border-l-2 border-white/20 pl-4 transition-colors group-hover:border-ember sm:pl-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-white/60 uppercase">
              <span>03 / VERIFICATION</span>
            </div>
            <h2 className="mt-2 text-base font-semibold text-white">
              Specs You Can Check
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65 text-pretty">
              Every listing states its pricing model, context window, API
              access, and self-hosting path, with the date we last checked them.
              No AI-written blurbs and no scraped imports. If a spec is wrong,
              the maker can claim the listing and fix it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryGrid({
  counts,
  copy,
}: {
  counts: Map<string, number>;
  copy: Record<string, string>;
}) {
  return (
    <section id="directory" className="bg-ink py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-ember uppercase">
              TAXONOMY & DIRECTORY
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              {copy["home.categoriesHeading"] ||
                "Browse by architecture & domain."}
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/60 text-pretty">
            Eight specialized intelligence domains indexed with verified specs,
            API access, and community ratings.
          </p>
        </div>

        {/* Architectural Workbench Grid (Replacing generic floating rounded cards) */}
        <div className="mt-10 overflow-hidden rounded-lg border border-white/10 bg-white/10">
          <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, idx) => {
              const count = counts.get(c.slug) ?? 0;
              const indexStr = String(idx + 1).padStart(2, "0");
              return (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className="group relative flex flex-col justify-between bg-ink p-6 transition-all duration-150 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 focus-visible:ring-inset"
                >
                  <div>
                    {/* Index header */}
                    <div className="flex items-center justify-between font-mono text-xs text-white/50">
                      <span className="font-semibold text-ember group-hover:text-ember-hot">
                        {indexStr}
                      </span>
                      <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium tracking-wider text-white/70 tabular-nums uppercase group-hover:bg-ember/15 group-hover:text-ember">
                        {count} tools
                      </span>
                    </div>

                    {/* Category Title */}
                    <h3 className="mt-4 flex items-center justify-between text-base font-semibold text-white transition-colors group-hover:text-ember">
                      <span>{c.name}</span>
                      <span
                        aria-hidden
                        className="font-mono text-xs text-white/55 transition-transform group-hover:translate-x-0.5 group-hover:text-ember"
                      >
                        →
                      </span>
                    </h3>

                    {/* Crisp blurb */}
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/55 text-pretty">
                      {firstSentence(CATEGORY_BLURBS[c.slug] ?? "")}
                    </p>
                  </div>

                  {/* Bottom hairline accent */}
                  <div className="mt-6 border-t border-white/[0.06] pt-3">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-white/60 uppercase group-hover:text-white/80">
                      View Domain Index
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingBand({ copy }: { copy: Record<string, string> }) {
  return (
    <section id="submit" className="border-t border-white/[0.08] bg-ink py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric closing: copy leads left, action sits right, so the
            page ends on a decisive beat instead of another centered column. */}
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-ember uppercase">
              TOOL DIRECTORY
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              {copy["home.closingHeadline"] ||
                "Building an AI tool for production?"}
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/65 text-pretty">
              {copy["home.closingSub"] ||
                "Browse independently reviewed AI tools, compare them side by side, and shortlist what fits your stack."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 md:justify-end">
            <Link
              href="/tools"
              className="pressable inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Browse Full Directory
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

type HomeJournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingMinutes: number;
  publishedAt: string | null;
};

/** Latest published Journal posts (empty on failure: the section hides). */
async function loadLatestJournal(): Promise<HomeJournalPost[]> {
  try {
    const res = await shadowJournalList(createServerConvexClient()!, 3);
    const posts = (res?.posts ?? []) as Array<{
      slug: string;
      title: string;
      excerpt: string;
      category: string;
      readingMinutes: number;
      publishedAt: string | null;
    }>;
    return posts.slice(0, 3).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category,
      readingMinutes: p.readingMinutes,
      publishedAt: p.publishedAt,
    }));
  } catch {
    return [];
  }
}

function journalDateLabel(iso: string | null): string {
  if (!iso) return "Latest";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function JournalSection({ posts }: { posts: HomeJournalPost[] }) {
  if (posts.length === 0) return null;
  return (
    <section id="journal" className="bg-ink py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-ember uppercase">
              THE PROTHER JOURNAL
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Notes from the <span className="text-ember">directory.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-white/60 text-pretty">
              Evaluation guides, pricing breakdowns, and ecosystem reviews
              written by the people who maintain the catalog.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/best-ai-tools-december-2026"
              className="inline-flex h-10 items-center rounded-lg border border-ember/40 bg-ember/10 px-4 font-mono text-xs tracking-wider text-ember uppercase transition-colors hover:bg-ember/20"
            >
              Best AI tools December 2026
            </Link>
            <Link
              href="/journal"
              className="inline-flex h-10 items-center rounded-lg border border-white/15 bg-white/[0.04] px-4 font-mono text-xs tracking-wider text-white/80 uppercase transition-colors hover:border-white/30 hover:text-white"
            >
              All journal posts →
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="flex">
              <Link
                href={`/journal/${p.slug}`}
                className="group flex h-full w-full flex-col rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-ember/40 hover:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-ember/30 bg-ember/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-ember uppercase">
                    {p.category}
                  </span>
                  <span className="font-mono text-[11px] tracking-wider text-white/45 uppercase">
                    {journalDateLabel(p.publishedAt)}
                  </span>
                </div>
                <h3 className="mt-4 text-lg leading-snug font-semibold text-white transition-colors group-hover:text-ember">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/55">
                  {p.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between pt-5 font-mono text-[11px] tracking-wider text-white/50 uppercase">
                  <span>{p.readingMinutes} min read</span>
                  <span className="text-ember">Read →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandAnswer() {
  return (
    <section aria-label="About Prother" className="mx-auto max-w-6xl px-4 pb-2 sm:px-6">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ember">
          Prother AI tools directory
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          What is Prother?
        </h2>
        <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-white/75">
          Prother is a human-curated AI tools directory for finding and comparing
          AI models, agents, and developer tools. Every listing is selected by
          editors against six published standards, with verified specs, honest
          pricing labels, and side-by-side comparisons. There are no open
          submissions, no paid rankings, and no account required.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { href: "/about", label: "How Prother works" },
            { href: "/tools", label: "Browse all AI tools" },
            { href: "/compare", label: "Compare tools" },
            { href: "/topics/coding", label: "AI coding assistants" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-ember/40 hover:text-ember"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Homepage entity graph: WebSite + Organization (brand identity for the
 *  knowledge panel). The SearchAction is honest: /tools search runs
 *  client-side over the baked catalog with server-rendered results for the
 *  default directory. */
export default async function Page() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prother.dev";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: `${base}/`,
        name: "Prother",
        description:
          "Prother is a human-curated AI tools directory for finding and comparing AI models, agents, and developer tools with honest pricing and side-by-side comparisons.",
        publisher: { "@id": `${base}/#organization` },
        inLanguage: "en",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${base}/tools?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        url: `${base}/`,
        name: "Prother",
        logo: {
          "@type": "ImageObject",
          url: `${base}/og/site.png`,
          width: 1200,
          height: 630,
        },
        description:
          "Prother is a curated AI tools directory for AI products, models, agents, and developer tools.",
      },
    ],
  };

  const [bundle, siteData, journalPosts] = await Promise.all([
    loadHomepageBundle(),
    getSiteData(),
    loadLatestJournal(),
  ]);
  const counts = liveCountByCategory(bundle);
  const picks = getEditorsPicks(bundle);
  const tagCounts = liveCountByTag(bundle);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      {/* 01 Hero + search: explain value and start discovery */}
      <Hero initialStats={siteData.stats} initialSettings={siteData.settings} />

      <BrandAnswer />

      {/* 02 Browse by task: help users who don't know what to search for */}
      <IntentPath counts={tagCounts} />

      {/* 03 Popular tools and models: surface immediately useful, high-demand listings */}
      <TrendingStrip />

      {/* 04 Compare tools: demonstrate the directory's unique value */}
      <CompareSection />

      {/* 05 Categories: enable deeper exploration and topical discovery */}
      <CategoryTicker />
      <CategoryGrid counts={counts} copy={siteData.settings} />

      {/* 06 Editorial picks and trust: show human curation and review standards */}
      <EditorsPicks picks={picks} copy={siteData.settings} />
      <EngineeringStandards />

      {/* 06b Journal: link the latest editorial and the December 2026 hub */}
      <JournalSection posts={journalPosts} />

      {/* 07 Submit a tool + footer: support community contributions and navigation */}
      <ClosingBand copy={siteData.settings} />
    </>
  );
}
