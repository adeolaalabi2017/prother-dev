import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Read-only reviews section for the static export: the aggregate score card
 * and the baked review list from the build-time snapshot. The submission
 * form (and its /api/reviews round trip) was retired with the runtime
 * server, so this renders the same presentation with no client island.
 */
export type ReviewAggregate = {
  count: number;
  ease: number;
  power: number;
  value: number;
  overall: number;
};

export type ReviewRow = {
  id: string;
  author: string;
  ease: number;
  power: number;
  value: number;
  body: string;
  createdAt: string;
  mine?: boolean;
  status?: string;
};

const PANEL = "rounded-lg border border-white/10 bg-white/[0.02]";

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "size-3",
            i <= value ? "fill-ember text-ember" : "text-white/25",
          )}
        />
      ))}
    </span>
  );
}

function DimBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-14 shrink-0 font-mono text-[10px] tracking-wider text-white/50">
        {label}
      </span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-ember"
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
      <span className="w-8 shrink-0 text-right font-mono text-[11px] tabular-nums text-white/70">
        {value.toFixed(1)}
      </span>
    </div>
  );
}

function utcDateLabel(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ToolReviewsStatic({
  toolName,
  initialReviews,
  initialAggregate,
}: {
  toolName: string;
  initialReviews: ReviewRow[];
  initialAggregate: ReviewAggregate | null;
}) {
  const reviewList = initialReviews;
  const aggregate = initialAggregate;
  const count = aggregate?.count ?? reviewList.length;

  return (
    <section aria-label="Reviews" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">
          Reviews ({count})
        </h3>
        <span className="font-mono text-xs text-white/45">HONEST AND VERIFIED ONLY</span>
      </div>

      {aggregate && (
        <div className={cn(PANEL, "flex flex-col gap-5 p-5 sm:flex-row sm:items-center")}>
          <div className="text-center sm:w-32">
            <span className="block text-4xl font-semibold tabular-nums text-white">
              {aggregate.overall.toFixed(1)}
            </span>
            <div className="mt-1 flex justify-center">
              <Stars value={Math.round(aggregate.overall)} />
            </div>
            <span className="mt-1 block font-mono text-[11px] tracking-wider text-white/50 uppercase">
              {aggregate.count} {aggregate.count === 1 ? "review" : "reviews"}
            </span>
          </div>
          <div className="grid min-w-0 flex-1 gap-2 sm:border-l sm:border-white/10 sm:pl-6">
            <DimBar label="EASE" value={aggregate.ease} />
            <DimBar label="POWER" value={aggregate.power} />
            <DimBar label="VALUE" value={aggregate.value} />
          </div>
        </div>
      )}

      {!aggregate && count === 0 && (
        <p className={cn(PANEL, "p-4 font-mono text-xs uppercase tracking-[0.2em] text-white/60")}>
          No reviews yet for {toolName}.
        </p>
      )}

      {reviewList.length > 0 && (
        <ul
          className={cn(
            "space-y-3",
            reviewList.length > 4 && "max-h-96 overflow-y-auto pr-1",
          )}
          aria-label="Review list"
        >
          {reviewList.map((r) => (
            <li key={r.id} className={cn(PANEL, "p-4 space-y-2")}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-sm font-semibold text-white">{r.author}</span>
                <span className="flex items-center gap-1">
                  <Stars value={Math.round((r.ease + r.power + r.value) / 3)} />
                </span>
                <span className="ml-auto font-mono text-[11px] text-white/45">
                  {utcDateLabel(r.createdAt)}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/70">{r.body}</p>
              <div className="flex flex-wrap gap-3 font-mono text-[10px] tracking-wider text-white/45 uppercase">
                <span>EASE {r.ease.toFixed(1)}</span>
                <span>POWER {r.power.toFixed(1)}</span>
                <span>VALUE {r.value.toFixed(1)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
