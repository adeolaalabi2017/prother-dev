import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { and, eq, inArray } from "drizzle-orm";
import { Breadcrumbs } from "@/lib/breadcrumbs";
import { ToolLogo } from "@/components/prother/tool-logo";
import { getD1 } from "@/lib/d1/client";
import { categories, tools } from "@/lib/d1/schema";
import { safeJsonLd } from "@/lib/safe-json-ld";
import {
  DEC_2026_ARTICLE,
  DEC_2026_COMPARE_SLUGS,
  DEC_2026_TOOL_GROUPS,
  DEC_2026_TOOL_SLUGS,
} from "@/lib/december-2026";

export const dynamic = "force-static";

const SITE_BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prother.dev";
const PAGE_PATH = "/best-ai-tools-december-2026";
const PAGE_TITLE = "Best AI Tools December 2026: 21 Verified Listings | Prother";
const PAGE_DESCRIPTION =
  "The 21 best AI tools added in December 2026, verified against vendor sources: GPT-6.3 Astra, GPT-6.2 Sol, Gemini 4 Carbon, Nano Banana 3, Crystal, and more.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "best AI tools December 2026",
    "AI tools December 2026",
    "new AI tools December 2026",
    "GPT-6.3 Astra",
    "Gemini 4 Carbon",
    "Nano Banana 3",
    "Agenta",
    "Crystal",
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "Prother",
    type: "website",
    images: [
      {
        url: "/og/posts/state-of-ai-tooling-december-2026.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/og/posts/state-of-ai-tooling-december-2026.png"],
  },
};

type HubTool = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string;
  logoUrl: string | null;
  pricingModel: string;
  startingPrice: string | null;
  categoryName: string;
  categorySlug: string;
  createdAt: number;
};

function addedDateLabel(ms: number): string {
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function pricingBadge(model: string, price: string | null): string {
  switch (model) {
    case "free":
      return "Free";
    case "freemium":
      return price ? `Freemium (${price})` : "Freemium";
    case "paid":
      return price ? `Paid (${price})` : "Paid";
    case "open_source":
      return "Open Source";
    default:
      return "Free";
  }
}

async function getDecemberTools(): Promise<HubTool[]> {
  const db = await getD1();
  if (!db) return [];
  const [toolRows, catRows] = await Promise.all([
    db
      .select({
        slug: tools.slug,
        name: tools.name,
        tagline: tools.tagline,
        emoji: tools.logoEmoji,
        gradient: tools.logoGradient,
        logoUrl: tools.logoUrl,
        pricingModel: tools.pricingModel,
        startingPrice: tools.startingPrice,
        categoryId: tools.categoryId,
        createdAt: tools.createdAt,
      })
      .from(tools)
      .where(and(eq(tools.status, "live"), inArray(tools.slug, DEC_2026_TOOL_SLUGS))),
    db
      .select({
        id: categories.id,
        slug: categories.slug,
        name: categories.name,
      })
      .from(categories),
  ]);
  const catById = new Map(catRows.map((c) => [c.id, c]));
  const bySlug = new Map(toolRows.map((t) => [t.slug, t]));
  const ordered: HubTool[] = [];
  for (const group of DEC_2026_TOOL_GROUPS) {
    for (const slug of group.slugs) {
      const t = bySlug.get(slug);
      if (!t) continue;
      const cat = catById.get(t.categoryId);
      ordered.push({
        slug: t.slug,
        name: t.name,
        tagline: t.tagline,
        emoji: t.emoji,
        gradient: t.gradient,
        logoUrl: t.logoUrl ?? null,
        pricingModel: t.pricingModel,
        startingPrice: t.startingPrice ?? null,
        categoryName: cat?.name ?? "AI Tools",
        categorySlug: cat?.slug ?? group.categorySlug,
        createdAt: t.createdAt,
      });
    }
  }
  return ordered;
}

const HUB_FAQS = [
  {
    q: "What were the biggest AI tool releases in December 2026?",
    a: "December centered on models and agent infrastructure: GPT-6.3 Astra and GPT-6.2 Sol from OpenAI, Gemini 4 Carbon and Gemini 4 Argon from Google, Meta Muse Wonder and Muse Ember 1.1, Nano Banana 3 for layered image editing, and Agenta, Strands Agents, and Amazon Bedrock AgentCore for building and running agents.",
  },
  {
    q: "Which December 2026 tools are free or open source?",
    a: "Open-source or free listings from December include Crystal (GNU AGPL v3, free local-first Mac app), Agenta (MIT, free to self-host), Strands Agents, Cloudflare Clef, EmbeddingGemma 2, LFM3, NVIDIA Nemotron 3.5 Bolt E4B, and Nemotron 3.5 Super VL. Genie 4 is listed as a free research preview with no public API.",
  },
  {
    q: "How were these December 2026 tools verified?",
    a: "Each listing is checked against the vendor's own site at listing time, and every pricing label carries the date it was last checked. The companion article, State of AI tooling: December 2026, records its own pricing checks from December 26 to 27, 2026 and flags anything Google or other vendors would not confirm. Crystal, added December 29, was verified against crystal.design and its GitHub repository on December 29, 2026.",
  },
  {
    q: "How can I compare December 2026 tools side by side?",
    a: "Eight head-to-head pages pair December releases with comparable listings: Claude Opus 5.5 vs GPT-6.3 Astra, Gemini 4 Carbon vs GPT-6.3 Astra, Claude Haiku 5.5 vs GPT-6.2 Sol, Claude Haiku 5.5 vs Muse Ember 1.1, Agenta vs Coze, LangGraph vs Strands Agents, Amazon Bedrock AgentCore vs DigitalOcean Managed Agents, and Midjourney vs Nano Banana 3.",
  },
];

export default async function BestAiToolsDecember2026Page() {
  const hubTools = await getDecemberTools();
  const articleHref = `/journal/${DEC_2026_ARTICLE.slug}`;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best AI tools December 2026",
    description: PAGE_DESCRIPTION,
    numberOfItems: hubTools.length,
    itemListElement: hubTools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: `${SITE_BASE}/tools/${t.slug}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HUB_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-ink pb-20 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Breadcrumbs
          trail={[
            { name: "Home", href: "/" },
            { name: "Best AI tools December 2026" },
          ]}
        />

        <header className="mt-8 border-b border-white/10 pb-10">
          <p className="font-mono text-xs tracking-[0.25em] text-ember uppercase">
            December 2026 hub
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-white sm:text-5xl">
            Best AI tools <span className="text-ember">December 2026</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/65 sm:text-lg">
            Twenty-one AI tools joined the Prother directory in December 2026:
            20 in the original December launch round and Crystal, added
            December 29. This page gathers all of them in one place, links the
            {" "}
            {DEC_2026_ARTICLE.title.toLowerCase()} review, and points to the new
            head-to-head comparisons that put December releases next to
            established listings.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={articleHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ember px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ember-hot"
            >
              Read the December review
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/85 transition-colors hover:border-ember/40 hover:text-ember"
            >
              Browse all comparisons
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </header>

        {/* Featured review */}
        <section aria-label="December 2026 review" className="mt-10">
          <Link
            href={articleHref}
            className="group grid gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-ember/40 hover:bg-white/[0.04] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:p-6"
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <img
                src={DEC_2026_ARTICLE.image}
                alt={DEC_2026_ARTICLE.imageAlt}
                width={1600}
                height={900}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-mono text-[11px] tracking-[0.2em] text-ember uppercase">
                Journal · Ecosystem · {DEC_2026_ARTICLE.readingMinutes} min read
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-ember">
                {DEC_2026_ARTICLE.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {DEC_2026_ARTICLE.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs tracking-wider text-ember uppercase">
                Read the full review
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </div>
          </Link>
        </section>

        {/* All 21 December tools */}
        <section aria-label="All December 2026 tool listings" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-ember uppercase">
                The December list
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                All {hubTools.length} tools added in December 2026
              </h2>
            </div>
            <Link
              href="/tools"
              className="font-mono text-xs tracking-wider text-white/55 uppercase transition-colors hover:text-ember"
            >
              Full directory →
            </Link>
          </div>

          {hubTools.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-white/60">
              The December 2026 listings are being refreshed. See the{" "}
              <Link href={articleHref} className="text-ember underline">
                December review
              </Link>{" "}
              in the meantime.
            </p>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hubTools.map((t) => (
                <article
                  key={t.slug}
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-ember/40 hover:bg-white/[0.04]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <ToolLogo
                        slug={t.slug}
                        name={t.name}
                        logoUrl={t.logoUrl}
                        emoji={t.emoji}
                        gradient={t.gradient}
                        size="lg"
                      />
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-right font-mono text-[10px] tracking-wider text-white/60 uppercase">
                        {pricingBadge(t.pricingModel, t.startingPrice)}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white transition-colors group-hover:text-ember">
                      <Link href={`/tools/${t.slug}`}>{t.name}</Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                      {t.tagline}
                    </p>
                    <p className="mt-2 font-mono text-[10px] tracking-wider text-white/40 uppercase">
                      Added {addedDateLabel(t.createdAt)}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-3 text-xs">
                    <span className="font-mono tracking-wider text-white/45 uppercase">
                      <Link
                        href={`/categories/${t.categorySlug}`}
                        className="transition-colors hover:text-ember"
                      >
                        {t.categoryName}
                      </Link>
                    </span>
                    <Link
                      href={`/tools/${t.slug}`}
                      className="inline-flex items-center gap-1 font-mono tracking-wider text-ember uppercase hover:underline"
                    >
                      View listing
                      <ArrowUpRight className="size-3" aria-hidden />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* New comparisons */}
        <section aria-label="December tool comparisons" className="mt-16 border-t border-white/10 pt-12">
          <p className="font-mono text-xs tracking-[0.25em] text-ember uppercase">
            Head to head
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            December 2026 comparisons
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60">
            Each page puts a December release beside a comparable listing and
            builds the table from verified pricing, feature rows, and only the
            claims the listings support.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {DEC_2026_COMPARE_SLUGS.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-ember/40 hover:bg-white/[0.04]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-wider text-white/45 uppercase">
                      Side-by-side comparison
                    </span>
                    <span className="rounded-full bg-ember/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-ember uppercase">
                      VS
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white transition-colors group-hover:text-ember">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                    {c.note}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs tracking-wider text-ember uppercase">
                  Compare specs
                  <ArrowUpRight className="size-3" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Methodology + FAQ */}
        <section aria-label="How this list was built" className="mt-16 border-t border-white/10 pt-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-ember uppercase">
                How we built this list
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Verified listings, no paid placement
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/65">
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                  Every tool here is a live Prother listing added in December 2026.
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                  Pricing labels carry the date each vendor page was last checked,
                  and the December review records its source checks from December 26
                  to 27, 2026.
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                  Where a vendor has not published a spec, such as Gemini 4
                  Carbon&apos;s context window, the listing says so instead of guessing.
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              {HUB_FAQS.map((f) => (
                <div
                  key={f.q}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <h3 className="text-base font-semibold text-white">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
