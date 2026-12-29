import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { QuickAnswer, RelatedLink } from "@/lib/seo-quick-wins";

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
