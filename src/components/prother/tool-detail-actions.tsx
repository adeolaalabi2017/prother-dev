"use client";

import { useCallback, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Download,
  KeyRound,
  Scale,
  Share2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useExplorer } from "./explorer-store";
import { getToolInstallInfo } from "@/lib/tool-install";

/**
 * Client island for the static tool page: the interactive sliver of
 * /tools/[slug]. Accounts-era actions (save/bookmark, collection popover,
 * report) were retired with the runtime server; what remains is the
 * outbound links, the compare tray, and native share.
 *
 *  · VISIT   → the primary outbound link to the tool's website.
 *  · DOWNLOAD → direct download or installer for the tool.
 *  · COMPARE → the shared explorer-store compare tray (up to two tools).
 *  · SHARE   → navigator.share with clipboard fallback on the clean URL
 *    /tools/<slug>.
 */

export function ToolDetailActions({
  slug,
  name,
  websiteUrl,
  githubUrl,
}: {
  slug: string;
  name: string;
  /** Outbound link to the tool's site. */
  websiteUrl: string;
  githubUrl?: string | null;
}) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const addCompare = useExplorer((s) => s.addCompare);
  const removeCompare = useExplorer((s) => s.removeCompare);
  const compareSlugs = useExplorer((s) => s.compare);

  const inCompare = compareSlugs.includes(slug);
  const compareFull = compareSlugs.length >= 4 && !inCompare;

  const onCompare = useCallback(() => {
    if (inCompare) removeCompare(slug);
    else if (!compareFull) addCompare(slug);
  }, [slug, inCompare, compareFull, addCompare, removeCompare]);

  const onShare = useCallback(async () => {
    const url = `${window.location.origin}/tools/${slug}`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${name} · Prother`, url });
        return;
      } catch (err) {
        // User dismissed the share sheet: not an error.
        if (err instanceof DOMException && err.name === "AbortError") return;
        // Unsupported-ish or denied -> fall through to the clipboard.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
      toast({ title: "Link copied" });
    } catch {
      toast({
        title: "Could not copy the link",
        description: url,
        variant: "destructive",
      });
    }
  }, [slug, name, toast]);

  const iconBtn =
    "pressable inline-flex size-11 items-center justify-center rounded-full border bg-white/[0.03] transition-colors hover:bg-white/[0.08]";

  const installInfo = getToolInstallInfo({ slug, name, websiteUrl, githubUrl });

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={`${name} actions`}>
      <a
        href={websiteUrl}
        target="_blank"
        rel="noopener noreferrer nofollow"
        aria-label={`Visit ${name} website`}
        className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-ember px-5 text-sm font-semibold tracking-wide text-[#0A0A0A] transition hover:bg-ember-hot"
      >
        Visit website
        <ArrowUpRight className="size-4" aria-hidden />
      </a>

      {!installInfo.isRedundantWithWebsite && (
        <a
          href={installInfo.actionUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label={`${installInfo.actionLabel} for ${name}`}
          className="pressable inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold tracking-wide text-white transition hover:border-ember/40 hover:bg-white/10 hover:text-ember"
        >
          {installInfo.actionType === "download" ? (
            <Download className="size-4 text-ember" aria-hidden />
          ) : installInfo.actionType === "api" ? (
            <KeyRound className="size-4 text-amber-400" aria-hidden />
          ) : (
            <ArrowUpRight className="size-4 text-white/70" aria-hidden />
          )}
          {installInfo.actionLabel}
        </a>
      )}

      <button
        type="button"
        aria-label={
          inCompare
            ? `Remove ${name} from comparison`
            : compareFull
              ? "Comparison is full (max 4 tools). Remove a tool first."
              : `Add ${name} to comparison`
        }
        aria-pressed={inCompare}
        disabled={compareFull}
        onClick={onCompare}
        className={cn(
          iconBtn,
          "border-white/10 hover:border-ember/40",
          inCompare ? "text-ember" : "text-white/70 hover:text-ember",
          compareFull && "opacity-40"
        )}
      >
        <Scale className="size-4" aria-hidden />
      </button>

      <button
        type="button"
        aria-label={`Share ${name}`}
        onClick={() => void onShare()}
        className={cn(
          iconBtn,
          "border-white/10 hover:border-ember/40",
          copied ? "text-mint" : "text-white/70 hover:text-ember"
        )}
      >
        {copied ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <Share2 className="size-4" aria-hidden />
        )}
      </button>
    </div>
  );
}
