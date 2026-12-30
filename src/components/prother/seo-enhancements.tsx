import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ContentSection, QuickAnswer, RelatedLink } from "@/lib/seo-quick-wins";

/** Short, listing-grounded answer block for search quick-win pages. */
export function QuickAnswerCard({ answer }: { answer: QuickAnswer }) {
  return (
    <section
      aria-label={answer.heading}
      className="mt-10 rounded-2xl border border-ember/25 bg-ember/[0.04] p-5 sm:p-6"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ember">
        Quick answer
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
        {answer.heading}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-white/80">
        {answer.lead}
      </p>
      {answer.points.length > 0 && (
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {answer.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-ember" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Direct-answer sections with paragraphs, bullets, FAQs, and internal links. */
export function DeepDiveSections({ sections }: { sections?: ContentSection[] }) {
  if (!sections || sections.length === 0) return null;
  return (
    <div className="mt-10 space-y-6">
      {sections.map((section) => (
        <section
          key={section.heading}
          aria-label={section.heading}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
        >
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {section.heading}
          </h2>
          {section.paragraphs?.map((paragraph, index) => (
            <p
              key={index}
              className="mt-3 text-[15px] leading-relaxed text-white/75"
            >
              {paragraph}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-ember" aria-hidden />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
          {section.faqs && section.faqs.length > 0 && (
            <div className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10 bg-black/20">
              {section.faqs.map((faq) => (
                <details key={faq.q} className="group px-4 py-3.5">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-white/90 transition-colors group-hover:text-ember">
                    {faq.q}
                  </summary>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          )}
          {section.links && section.links.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {section.links.map((link) => (
                <Link
                  key={`${link.href}-${link.anchor}`}
                  href={link.href}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/75 transition-colors hover:border-ember/40 hover:text-ember"
                >
                  {link.anchor}
                  <ArrowUpRight className="size-3" aria-hidden />
                </Link>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

/** Curated internal links rendered on source pages with keyword anchors. */
export function RelatedLinksBlock({ links }: { links: RelatedLink[] }) {
  if (links.length === 0) return null;
  return (
    <section
      aria-label="Related on Prother"
      className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
    >
      <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
        Related on Prother
      </h2>
      <ul className="mt-3 space-y-2.5">
        {links.map((link) => (
          <li
            key={`${link.href}-${link.anchor}`}
            className="text-sm leading-relaxed text-white/65"
          >
            <Link
              href={link.href}
              className="inline-flex items-center gap-1 font-semibold text-ember transition-colors hover:text-ember-hot"
            >
              {link.anchor}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
            <span className="text-white/45"> - {link.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
