import type { Metadata } from "next";
import { ToolsDirectory } from "@/components/prother/tools-directory";
import { AdsenseSlot } from "@/components/prother/adsense-slot";
import type { DirectoryRow } from "@/lib/directory-types";
import { createServerConvexClient } from "@/lib/convex";
import { shadowToolsDirectory } from "@/lib/data";
import { safeJsonLd } from "@/lib/safe-json-ld";

export const metadata: Metadata = {
  alternates: {
    canonical: "/tools",
    types: { "application/rss+xml": "/rss.xml" },
  },
  title: "AI tools · search & compare | Prother",
  description:
    "The curated directory for AI tools: search, compare, and save your stack. Filter by category, pricing, and tags. No gates. Browse free.",
  keywords: [
    "AI tools directory",
    "browse AI tools",
    "AI tool search",
    "search AI tools",
    "compare AI tools",
  ],
  openGraph: {
    title: "AI tools · search & compare | Prother",
    description:
      "The curated directory for AI tools: search, compare, and save your stack. Filter by category, pricing, and tags. No gates. Browse free.",
    siteName: "Prother",
    type: "website",
    images: [{ url: "/og/site.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI tools · search & compare | Prother",
    description:
      "The curated directory for AI tools: search, compare, and save your stack.",
    images: ["/og/site.png"],
  },
};

/** How many rows the client directory bootstraps with (matches its PAGE_LIMIT). */
const DIRECTORY_PAGE_LIMIT = 48;

/**
 * First page of live tools in the directory's default ordering (pinned →
 * Editor's Picks → curated → newest). Rendered into the HTML at build so
 * /tools carries real crawlable content before the client catalog loads;
 * then handed to <ToolsDirectory /> as its initial state.
 */
async function directoryInitialRows(): Promise<{ rows: DirectoryRow[]; total: number }> {
  const res = await shadowToolsDirectory(createServerConvexClient(), {
    categorySlug: null,
    q: null,
    pricing: null,
    tag: null,
    sort: "featured",
    page: 1,
    pageSize: DIRECTORY_PAGE_LIMIT,
  });
  if ("error" in res) throw new Error(res.error);
  return { rows: res.rows as DirectoryRow[], total: res.total };
}

/**
 * /tools — the discovery directory. The static build pre-renders the default
 * (featured) first page server-side; search, filters, sorting, and paging run
 * client-side over the baked catalog (public/data/index.json). The old
 * /tools?q= server SERP is gone: with a static export one URL cannot carry a
 * per-query server render, and ?q= was noindex anyway (the client toolbar
 * picks up ?q= from the URL and filters live).
 */
export default async function ToolsPage() {
  const initial = await directoryInitialRows();

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI tools on Prother",
    description:
      "The curated directory of AI tools: search, compare, and save your stack.",
    numberOfItems: initial.rows.length,
    itemListElement: initial.rows.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://prother.dev"}/tools/${t.slug}`,
    })),
  };

  return (
    <div className="pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(itemListJsonLd) }}
      />
      <ToolsDirectory initialRows={initial.rows} initialTotal={initial.total} />
      {/* Third-party ad banner: after the full ranked directory, never
          interleaved with listings. */}
      <AdsenseSlot format="banner" className="mx-auto mt-2 max-w-5xl px-4 sm:px-6" />
    </div>
  );
}
