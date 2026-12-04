"use client";

import { useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { ToolLogo } from "./tool-logo";
import type { CompareMatrix, CompareMatrixTool } from "@/lib/compare";

/**
 * Client half of /compare/[category]: renders the feature matrix from the
 * server-baked data (prerendered from the SQLite snapshot). The interactive
 * picker and its GET /api/compare/matrix fetch are retired with the static
 * export; the only client interaction left is the "Only differences" toggle.
 */

/** Case-insensitive, trim-normalized feature value for diff detection. */
function normValue(v: string | undefined): string {
  return (v ?? "").trim().toLowerCase();
}

// ── Table atoms ───────────────────────────────────────────────────────────

function Row({ label, cells }: { label: React.ReactNode; cells: React.ReactNode[] }) {
  return (
    <tr className="border-t border-white/10">
      <th
        scope="row"
        className="sticky left-0 z-10 border-r border-white/10 bg-ink p-4 text-left align-top font-mono text-xs font-medium uppercase tracking-wider text-white/60"
      >
        {label}
      </th>
      {cells.map((cell, i) => (
        <td key={i} className="p-4 align-top text-sm text-white/80">
          {cell}
        </td>
      ))}
    </tr>
  );
}

/** No-data glyph (the one allowed dash: a placeholder, not punctuation). */
function MissingValue({ title }: { title: string }) {
  return (
    <span className="text-white/55" title={title}>
      -
    </span>
  );
}

// ── Component ─────────────────────────────────────────────────────────────

export function CompareMatrixView({ matrix }: { matrix: CompareMatrix | null }) {
  const [diffOnly, setDiffOnly] = useState(false);

  if (!matrix || matrix.tools.length < 2) {
    return (
      <div className="rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-8 text-center">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-white/60">
          Not enough live tools to compare yet
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/60">
          A side-by-side table needs at least two live tools in the category.
        </p>
      </div>
    );
  }

  const tools = matrix.tools;
  const axes = matrix.category.features;

  const axisDiffers = new Map<string, boolean>();
  for (const axis of axes) {
    axisDiffers.set(axis, new Set(tools.map((t) => normValue(t.features[axis]))).size > 1);
  }
  const visibleAxes = diffOnly ? axes.filter((a) => axisDiffers.get(a)) : axes;

  // "LEADS" badge: exactly one tool strictly holds the top overall rating
  // (only meaningful when at least two tools are rated).
  const ratedOveralls = tools
    .filter((t) => t.rating != null)
    .map((t) => t.rating!.overall);
  const topOverall = ratedOveralls.length >= 2 ? Math.max(...ratedOveralls) : null;
  const leadCount =
    topOverall != null ? ratedOveralls.filter((v) => v === topOverall).length : 0;
  const leads = (t: CompareMatrixTool): boolean =>
    topOverall != null &&
    leadCount === 1 &&
    t.rating != null &&
    t.rating.overall === topOverall;

  return (
    <section aria-label="Feature comparison" className="space-y-6">
      {/* Table toolbar: counts + diff toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
          {tools.length} {tools.length === 1 ? "tool" : "tools"} · {axes.length}{" "}
          {axes.length === 1 ? "feature" : "features"}
        </p>
        <label
          htmlFor="diff-only"
          className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-white/70"
        >
          <Switch
            id="diff-only"
            checked={diffOnly}
            onCheckedChange={setDiffOnly}
            aria-label="Show only rows where the selected tools differ"
            className="data-[state=checked]:bg-ember data-[state=unchecked]:bg-white/15"
          />
          Only differences
        </label>
      </div>

      {/* Matrix table (horizontal scroll; sticky feature column) */}
      <div className="overflow-x-auto rounded-lg border border-white/10 bg-white/[0.02]">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            Feature comparison of {tools.map((t) => t.name).join(", ")}
          </caption>
          <thead>
            <tr className="border-b border-white/10">
              <th
                scope="col"
                className="sticky left-0 z-10 min-w-[140px] border-r border-white/10 bg-ink p-4 text-left font-mono text-xs font-medium uppercase tracking-wider text-white/60"
              >
                Feature
              </th>
              {tools.map((t) => (
                <th
                  key={t.slug}
                  scope="col"
                  className="min-w-[190px] p-4 text-left align-top font-normal"
                >
                  <div className="flex items-start gap-3">
                    <ToolLogo
                      slug={t.slug}
                      name={t.name}
                      logoUrl={(t as any).logoUrl}
                      emoji={t.emoji}
                      gradient={t.gradient}
                      size="md"
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/tools/${t.slug}`}
                        className="text-sm font-bold text-white hover:text-ember"
                      >
                        {t.name}
                      </Link>
                      <p className="mt-0.5 line-clamp-2 text-xs text-white/55">
                        {t.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 font-mono text-xs text-white/60">
                    {pricingLabel(t.pricing.model, t.pricing.price)}
                  </p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <Row
              label="Pricing"
              cells={tools.map((t) => (
                <span
                  key={t.slug}
                  className="font-mono text-sm text-white/80"
                  title={t.pricing.note ?? undefined}
                >
                  {pricingLabel(t.pricing.model, t.pricing.price)}
                </span>
              ))}
            />
            <Row
              label="Rating"
              cells={tools.map((t) =>
                t.rating ? (
                  <span
                    key={t.slug}
                    className={cn(
                      "inline-flex flex-wrap items-center gap-1.5",
                      leads(t) && "font-bold"
                    )}
                  >
                    <Star className="size-3.5 fill-ember text-ember" aria-hidden />
                    <span className="tabular-nums">{t.rating.overall.toFixed(1)}/5</span>
                    {leads(t) && (
                      <span className="rounded border border-ember/40 bg-ember/10 px-1.5 py-0.5 font-mono text-xs font-medium tracking-wider text-ember">
                        Leads
                      </span>
                    )}
                  </span>
                ) : (
                  <span key={t.slug} className="text-white/55">
                    Unrated
                    {t.reviewCount > 0
                      ? ` · ${t.reviewCount} ${t.reviewCount === 1 ? "review" : "reviews"}`
                      : ""}
                  </span>
                )
              )}
            />
            <Row
              label="Reviews"
              cells={tools.map((t) =>
                t.reviewCount > 0 ? (
                  <span key={t.slug} className="tabular-nums">
                    {t.reviewCount}
                  </span>
                ) : (
                  <MissingValue key={t.slug} title="No reviews yet" />
                )
              )}
            />
            <Row
              label="API access"
              cells={tools.map((t) =>
                t.hasApi ? (
                  <span key={t.slug} className="text-emerald-400" title="Offers an API">
                    ✓
                  </span>
                ) : (
                  <MissingValue key={t.slug} title="No public API" />
                )
              )}
            />
            {axes.length === 0 ? (
              <tr className="border-t border-white/10">
                <td colSpan={tools.length + 1} className="p-4 text-sm text-white/60">
                  This category doesn&apos;t have feature rows yet. The universal
                  rows above still apply.
                </td>
              </tr>
            ) : visibleAxes.length === 0 ? (
              <tr className="border-t border-white/10">
                <td colSpan={tools.length + 1} className="p-4 text-sm text-white/60">
                  These tools match on every listed feature. Turn off &quot;Only
                  differences&quot; to see the full matrix.
                </td>
              </tr>
            ) : (
              visibleAxes.map((axis) => (
                <Row
                  key={axis}
                  label={
                    <span className="flex items-center gap-2">
                      {axisDiffers.get(axis) && (
                        <span
                          aria-hidden
                          title="Tools differ here"
                          className="size-1.5 shrink-0 rounded-full bg-ember"
                        />
                      )}
                      {axis}
                    </span>
                  }
                  cells={tools.map((t) => {
                    const value = t.features[axis]?.trim();
                    return value ? (
                      <span key={t.slug} className="text-white/80">
                        {value}
                      </span>
                    ) : (
                      <MissingValue key={t.slug} title="Not provided by the listing yet" />
                    );
                  })}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-xs text-white/55">
        Missing values are shown as a dash.
      </p>
    </section>
  );
}

function pricingLabel(model: string, price: string | null): string {
  const base = model.replace(/_/g, " ");
  return price ? `${base} · ${price}` : base;
}
