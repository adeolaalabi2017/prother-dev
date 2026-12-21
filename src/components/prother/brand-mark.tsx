import { cn } from "@/lib/utils";

/**
 * Prother "Index Stack" brand mark: layered horizontal index bars referencing
 * search, ranking, and side-by-side comparison. Uses currentColor for neutral
 * bars so it adapts cleanly to dark and light themes.
 */
export function BrandMark({
  className,
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-6 shrink-0 text-white", className)}
      {...props}
    >
      <rect x="4" y="6.5" width="14.5" height="4.75" rx="1.5" fill="currentColor" />
      <rect x="21" y="6.5" width="7" height="4.75" rx="1.5" fill="var(--brand-ember, #ff6a00)" fillOpacity="0.55" />
      <rect x="4" y="13.625" width="24" height="4.75" rx="1.5" fill="var(--brand-ember, #ff6a00)" />
      <rect x="4" y="20.75" width="12" height="4.75" rx="1.5" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}
