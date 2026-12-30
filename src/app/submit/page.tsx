import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Breadcrumbs } from "@/lib/breadcrumbs";
import { DeepDiveSections, QuickAnswerCard } from "@/components/prother/seo-enhancements";
import type { ContentSection, QuickAnswer } from "@/lib/seo-quick-wins";
import { safeJsonLd } from "@/lib/safe-json-ld";

export const metadata: Metadata = {
  title: "Submit an AI Tool to Prother: How It Works | Prother",
  description:
    "Prother is a human-curated AI tools directory and does not accept open submissions. Here is how to suggest a tool or flag a listing correction by email.",
  keywords: [
    "submit AI tool",
    "submit a tool to Prother",
    "Prother submissions",
    "AI tools directory",
    "suggest an AI tool",
  ],
  alternates: { canonical: "/submit" },
  openGraph: {
    title: "Submit an AI Tool to Prother: How It Works | Prother",
    description:
      "Prother does not accept open submissions or run a public form. Email makers@prother.dev to suggest a tool or flag a listing correction.",
    siteName: "Prother",
    type: "website",
    images: [{ url: "/og/site.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Submit an AI Tool to Prother: How It Works | Prother",
    description:
      "Prother does not accept open submissions or run a public form. Email makers@prother.dev to suggest a tool or flag a listing correction.",
    images: ["/og/site.png"],
  },
};

const QUICK_ANSWER: QuickAnswer = {
  heading: "How do I submit a tool to Prother?",
  lead:
    "Prother is a human-curated AI tools directory, not an open launch platform. If you make an AI tool and want it considered for a listing, email makers@prother.dev with the tool name, website URL, and a short description of what it does. Editors review suggestions against the same six standards used for every listing, and a suggestion does not guarantee a listing.",
  points: [
    "No submission form, account, or queue: suggestions go by email to makers@prother.dev",
    "Include the official website, pricing model, and public docs or repository if available",
    "Listings are editorial, with no pay-to-play placement and no purchased rankings",
    "For a tool already listed, email the same address to flag a pricing or feature correction",
  ],
};

const SECTIONS: ContentSection[] = [
  {
    heading: "What to include in a tool suggestion",
    paragraphs: [
      "A useful suggestion gives editors enough to check the product quickly. Send one concise email per tool to makers@prother.dev with the details below.",
    ],
    bullets: [
      "Tool name and official website URL",
      "One or two sentences on what the tool does and who it is for",
      "Pricing model and whether a free tier or trial is available",
      "Public documentation, API reference, or repository link if one exists",
      "What is AI-native about the product, if that is not obvious from the site",
    ],
  },
  {
    heading: "How Prother reviews tools",
    paragraphs: [
      "Every listing is selected by editors and checked against six published standards. A suggestion enters the same review process as any other tool we consider; it does not create an open submission queue.",
    ],
    bullets: [
      "S1 Live and accessible: the URL resolves and the product is usable now",
      "S2 AI-native: AI is core to the product, not a checkbox",
      "S3 Complete listing: clear name, honest tagline, accurate pricing, and working links",
      "S4 Honest presentation: no fake free tiers or inflated claims",
      "S5 Safe and legal: no malware, phishing, or provider policy violations",
      "S6 English listing: the tool may serve any market, but the listing is written in English",
    ],
    links: [
      { href: "/about#standards", anchor: "Read all six listing standards" },
    ],
  },
  {
    heading: "Corrections for tools already listed",
    paragraphs: [
      "If a listed tool has changed its pricing, features, or availability, email makers@prother.dev with the listing URL and a link to the vendor page that shows the change. Editors verify corrections against the vendor's own site before updating the listing.",
    ],
    links: [
      { href: "/tools", anchor: "Browse the directory" },
      { href: "/about#standards", anchor: "About Prother" },
    ],
  },
  {
    heading: "Submitting a tool: common questions",
    faqs: [
      {
        q: "Does Prother accept tool submissions?",
        a: "Prother does not accept open submissions and does not run a public submission form or queue. You can email makers@prother.dev to suggest a tool for editorial consideration, but a listing is never guaranteed.",
      },
      {
        q: "Can I pay to have my tool listed or ranked higher?",
        a: "No. Prother listings are editorial selections with no pay-to-play placements and no purchased rankings. Editor's Pick and curated badges are earned through evaluation, never payment.",
      },
      {
        q: "How do I report an incorrect price on a listing?",
        a: "Email makers@prother.dev with the listing URL and a link to the vendor's current pricing page. Corrections are checked against the vendor site before the listing is updated.",
      },
      {
        q: "Does submitting a tool cost anything?",
        a: "No. Sending a suggestion by email is free, and using Prother is free with no account required. There is no paid submission process.",
      },
    ],
  },
];

const ALL_FAQS = SECTIONS.flatMap((section) => section.faqs ?? []);

export default function SubmitPage() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prother.dev";
  const breadcrumbTrail = [
    { name: "Home", href: "/" },
    { name: "Submit a tool" },
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Submit a tool", item: `${base}/submit` },
    ],
  };
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Submit an AI Tool to Prother",
    description:
      "How Prother handles tool suggestions and listing corrections: curated listings, no open submission form, and email contact for makers.",
    url: `${base}/submit`,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ALL_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-ink pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      <div className="border-b border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="mx-auto max-w-4xl px-4 pt-10 pb-12 sm:px-6">
          <Breadcrumbs trail={breadcrumbTrail} />

          <div className="mt-8">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-ember">
              Submitting a tool
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Submit an AI tool to Prother
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Prother is a human-curated AI tools directory. There is no public
              submission form or open queue; suggestions and corrections are
              handled by email and reviewed by editors.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pt-4 sm:px-6">
        <QuickAnswerCard answer={QUICK_ANSWER} />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="mailto:makers@prother.dev"
            className="pressable inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-ember px-5 text-sm font-semibold text-coal transition-colors hover:bg-ember-hot"
          >
            <Mail className="size-4" aria-hidden />
            Email makers@prother.dev
          </a>
          <Link
            href="/about#standards"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
          >
            Listing standards
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>

        <DeepDiveSections sections={SECTIONS} />

        <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <h2 className="text-xl font-semibold tracking-tight text-white">
            What Prother does not offer
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {[
              "No public tool submission form or submission queue",
              "No user accounts, upvoting, launch days, or leaderboards",
              "No purchased rankings or pay-to-play listings",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-ember" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
