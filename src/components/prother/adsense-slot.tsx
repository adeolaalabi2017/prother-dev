"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * AdsenseSlot - third-party display ads (Google AdSense), fully gated:
 *
 *  - Renders NOTHING unless NEXT_PUBLIC_ADSENSE_CLIENT is set at build time.
 *    The adsbygoogle.js script is loaded once in src/app/layout.tsx under the
 *    same env gate so multiple slots never emit duplicate script tags.
 *  - Zero-CLS contract (mirrors AdSlot): the unit box reserves a minimum
 *    height per format without clipping taller responsive creatives.
 *  - Pay-to-play firewall: this component is a labeled, bordered box that
 *    pages place well away from rankings, showdowns, and Editor's Picks.
 *    It must never wrap, interrupt, or sit inside ranked content.
 */

/** AdSense publisher ID ("ca-pub-..."), resolved at build time. */
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

/** Slot shapes. Height here sets the reserved minimum box height. */
export type AdsenseFormat = "banner" | "rail";

const FORMAT_H: Record<AdsenseFormat, number> = {
  banner: 110,
  rail: 250,
};

export function AdsenseSlot({
  format = "banner",
  slotId,
  className,
}: {
  format?: AdsenseFormat;
  /** AdSense unit ID from the dashboard; omit for automatic units. */
  slotId?: string;
  className?: string;
}) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT || pushedRef.current) return;
    pushedRef.current = true;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // AdSense blocked or not ready: the reserved box stays empty, quietly.
    }
  }, []);

  if (!ADSENSE_CLIENT) return null;

  return (
    <aside
      aria-label="Advertisement"
      data-adsense
      data-ad-format={format}
      className={cn("w-full", className)}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
        Advertisement
      </p>
      <div
        className="mt-1.5 flex items-center justify-center rounded-xl border border-white/5 bg-white/[0.015]"
        style={{ minHeight: FORMAT_H[format] }}
      >
        <ins
          className="adsbygoogle w-full"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
