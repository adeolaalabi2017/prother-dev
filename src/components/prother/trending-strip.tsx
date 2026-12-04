"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ToolLogo } from "./tool-logo";
import { loadIndex } from "@/lib/client-index";
import { cn } from "@/lib/utils";

/**
 * TrendingStrip — discovery-era UI surface. Ranked by build-time page views
 * over /tools/<slug> paths (page_view_daily snapshot, 7d/30d windows;
 * scripts/build-static-data.ts), rendered as a ranked grid with a week/month
 * window toggle. Fails soft: renders null.
 */

type TrendingWindow = "week" | "month";

type TrendingRow = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string;
  logoUrl: string | null;
  /** Page views within the selected window (baked at build). */
  views: number;
};

const WINDOWS: { value: TrendingWindow; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

/** Honest reason line: what actually ranked this row, e.g. "412 views this week". */
function reasonLine(views: number, window: TrendingWindow): string {
  const span = window === "month" ? "this month" : "this week";
  return `${views.toLocaleString("en-US")} view${views === 1 ? "" : "s"} ${span}`;
}

export function TrendingStrip() {
  const [window, setWindow] = useState<TrendingWindow>("week");
  // null → loading (skeletons); [] → fetch failed or nothing to show (render null)
  const [rows, setRows] = useState<TrendingRow[] | null>(null);

  useEffect(() => {
    let alive = true;
    loadIndex()
      .then((data) => {
        if (!alive) return;
        const bySlug = new Map(data.tools.map((t) => [t.slug, t]));
        const mapped = data.trending[window]
          .map((t) => {
            const tool = bySlug.get(t.slug);
            if (!tool) return null;
            return {
              slug: tool.slug,
              name: tool.name,
              tagline: tool.tagline,
              emoji: tool.emoji,
              gradient: tool.gradient,
              logoUrl: tool.logoUrl,
              views: t.views,
            } satisfies TrendingRow;
          })
          .filter((r): r is TrendingRow => r !== null)
          .slice(0, 8);
        setRows(mapped);
      })
      .catch(() => {
        if (alive) setRows([]);
      });
    return () => {
      alive = false;
    };
  }, [window]);

  const switchWindow = (w: TrendingWindow) => {
    if (w === window) return;
    setWindow(w);
    setRows(null); // skeletons while refetching
  };

  // Failure, empty feed, or nothing that actually happened in the window:
  // an empty trending snapshot hides the section entirely.
  if (rows !== null && rows.length === 0) return null;

  return (
    <section
      id="trending"
      className="border-t border-white/[0.08] bg-ink py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-ember uppercase">
              Trending ({window})
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              What the community is testing.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-white/60 text-pretty">
              Ranked by real page views over the selected window. No paid
              placement, no editorial weighting: a tool ranks here because
              people opened it.
            </p>
          </div>

          {/* window toggle - precision segmented control */}
          <div
            className="flex rounded-lg border border-white/10 bg-white/[0.03] p-1"
            role="group"
            aria-label="Trending window"
          >
            {WINDOWS.map((w) => (
              <button
                key={w.value}
                type="button"
                onClick={() => switchWindow(w.value)}
                aria-pressed={window === w.value}
                className={cn(
                  "rounded-md px-3.5 py-1 font-mono text-xs font-medium tracking-wider uppercase transition-all",
                  window === w.value
                    ? "bg-ember text-coal font-semibold shadow-sm"
                    : "text-white/60 hover:text-white",
                )}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>

        {/* ranked grid */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {rows === null &&
            Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-lg border border-white/10 bg-white/[0.03]"
              />
            ))}

          {rows?.slice(0, 8).map((row, i) => (
            <div
              key={row.slug}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3 transition-colors hover:border-ember/40 hover:bg-white/[0.04]"
            >
              <span className="w-6 shrink-0 text-center font-mono text-xs font-bold text-white/60 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>

              <ToolLogo
                slug={row.slug}
                name={row.name}
                logoUrl={row.logoUrl}
                emoji={row.emoji}
                gradient={row.gradient}
                size="md"
              />

              <div className="min-w-0 flex-1">
                <Link
                  href={`/tools/${row.slug}`}
                  aria-label={`Open ${row.name} on Prother`}
                  className="block max-w-full truncate text-left text-sm font-semibold text-white transition-colors hover:text-ember"
                >
                  {row.name}
                </Link>
                <p className="truncate text-xs text-white/55">{row.tagline}</p>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-1">
                <span
                  title="Page views in the selected window"
                  className="rounded border border-mint/30 bg-mint/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-mint"
                >
                  {row.views.toLocaleString("en-US")}
                </span>
                <span className="whitespace-nowrap font-mono text-[11px] text-white/50">
                  {reasonLine(row.views, window)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
