"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { cn } from "@/lib/utils";

/**
 * AdsenseSlot - third-party display ads (Google AdSense), fully gated:
 *
 *  - Renders NOTHING unless NEXT_PUBLIC_ADSENSE_CLIENT is set at build time.
 *    NEXT_PUBLIC_ vars are inlined into the client bundle, so with the var
 *    unset this is dead code: no script tag, no network call, no console
 *    noise. Paste the publisher ID ("ca-pub-...") into the env to go live.
 *  - Zero-CLS contract (mirrors AdSlot): the unit box reserves a FIXED
 *    height per format, so the creative swap never shifts layout.
 *  - Pay-to-play firewall: this component is a labeled, bordered box that
 *    pages place well away from rankings, showdowns, and Editor's Picks.
 *    It must never wrap, interrupt, or sit inside ranked content.
 */

/** AdSense publisher ID ("ca-pub-..."), resolved at build time. */
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

/** Slot shapes. Height here MUST match the reserved box below. */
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
    if (pushedRef.current) return;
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
        className="mt-1.5 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/[0.015]"
        style={{ height: FORMAT_H[format] }}
      >
        <ins
          className="adsbygoogle w-full"
          style={{ display: "block", height: "100%" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
      <Script
        id="adsense-init"
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_CLIENT)}`}
        crossOrigin="anonymous"
      />
    </aside>
  );
}
