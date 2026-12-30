import type { Metadata } from "next";
import { HowItWorks } from "@/components/prother/how-it-works";
import { AgentEra } from "@/components/prother/agent-era";
import { Standards } from "@/components/prother/standards";
import { Faq } from "@/components/prother/faq";
import { FAQS } from "@/lib/faq-data";
import { createServerConvexClient } from "@/lib/convex";
import { shadowSiteSetting } from "@/lib/data";
import { staticPageCopy } from "@/lib/static-pages";
import { safeJsonLd } from "@/lib/safe-json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Prother: Curated AI Tools Directory & Standards",
  description:
    "Prother is a human-curated AI tools directory with 8 categories, six published listing standards, and verified specs. No open submissions and no pay-to-win.",
  keywords: [
    "About Prother",
    "Prother AI tools directory",
    "AI tools directory",
    "AI tool discovery",
    "search AI tools",
    "listing standards",
  ],
  openGraph: {
    title: "About Prother: Curated AI Tools Directory & Standards",
    description:
      "Prother is a human-curated AI tools directory for AI models, agents, and developer tools: 8 categories, six published standards, and verified specs.",
    siteName: "Prother",
    type: "website",
    images: [{ url: "/og/site.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Prother: Curated AI Tools Directory & Standards",
    description:
      "Prother is a human-curated AI tools directory for AI models, agents, and developer tools: 8 categories, six published standards, and verified specs.",
    images: ["/og/site.png"],
  },
};

/** /about - the full story, assembled from the dedicated section components.
 *  Header copy is editable from the admin Site settings (`page.about`). */
export default async function AboutPage() {
  const raw = await shadowSiteSetting(createServerConvexClient(), "page.about").catch(() => null);
  const copy = staticPageCopy("page.about", raw ?? undefined);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />
      {/* Slim page header */}
      <section className="bg-ink pb-20 pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs tracking-[0.3em] text-ember-tint uppercase">
            {copy.kicker}
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tighter text-white md:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/60">{copy.intro}</p>
        </div>
      </section>

      <HowItWorks />
      <AgentEra />
      <Standards />
      <Faq />
    </div>
  );
}
