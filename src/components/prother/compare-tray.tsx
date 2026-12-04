"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useExplorer } from "./explorer-store";
import { useCompareTrayVisible } from "./compare-store";

/**
 * Floating compare tray - a bottom pill that follows the visitor across the
 * site after they add tools to a comparison. Supports 1 to 4 tools matching
 * the /compare matrix. Hidden whenever any full page is stacked on top
 * (rules in useCompareTrayVisible).
 */

export function CompareTray() {
  const router = useRouter();
  const visible = useCompareTrayVisible();
  const slugs = useExplorer((s) => s.compare);
  const removeCompare = useExplorer((s) => s.removeCompare);
  const reducedMotion = useReducedMotion();

  // Static export: the per-slug name endpoint is gone, so chips show the
  // slug (always human-readable) instead of the display name.
  const nameOf = (slug: string) => slug;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Compare tray"
          initial={reducedMotion ? false : { opacity: 0, y: 24, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={reducedMotion ? undefined : { opacity: 0, y: 24, x: "-50%" }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="fixed bottom-4 left-1/2 z-[65] -translate-x-1/2"
        >
          <div className="flex max-w-[calc(100vw-1.5rem)] items-center gap-2 rounded-full border border-ember/40 bg-coal px-4 py-2.5 shadow-2xl shadow-black/60">
            <Scale className="size-4 shrink-0 text-ember" aria-hidden />
            {slugs.length === 1 && (
              <>
                <p className="truncate font-mono text-xs uppercase tracking-[0.2em] text-white/80">
                  Compare · {nameOf(slugs[0]!)}
                </p>
                <p className="hidden truncate font-mono text-xs uppercase tracking-[0.2em] text-white/60 sm:block">
                  Pick 1 to 3 more tools
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${nameOf(slugs[0]!)} from comparison`}
                  onClick={() => removeCompare(slugs[0]!)}
                  className="ml-1 size-9 shrink-0 rounded-full text-white/50 hover:bg-white/10 hover:text-white"
                >
                  <X className="size-4" aria-hidden />
                </Button>
              </>
            )}

            {slugs.length >= 2 && (
              <>
                <div className="flex min-w-0 max-w-[60vw] items-center gap-1.5 overflow-x-auto scrollbar-none">
                  {slugs.map((slug, i) => (
                    <span
                      key={slug}
                      className="flex min-w-0 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] py-1 pl-2.5 pr-1"
                    >
                      <span className="max-w-24 truncate text-xs font-semibold text-white/90 sm:max-w-32">
                        {nameOf(slug)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeCompare(slug)}
                        aria-label={`Remove ${nameOf(slug)} from comparison`}
                        className="flex size-6 shrink-0 touch-manipulation items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <X className="size-3" aria-hidden />
                      </button>
                      {i < slugs.length - 1 && (
                        <span
                          aria-hidden
                          className="mr-1 shrink-0 font-mono text-[10px] text-ember"
                        >
                          VS
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <span className="hidden font-mono text-xs text-white/50 sm:inline">
                  {slugs.length}/4
                </span>
                <Button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/compare?tools=${slugs.map(encodeURIComponent).join(",")}`
                    )
                  }
                  className="pressable h-10 shrink-0 rounded-full bg-ember px-4 font-mono text-sm font-semibold tracking-wider text-[#0A0A0A] hover:bg-ember-hot"
                >
                  COMPARE →
                </Button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

