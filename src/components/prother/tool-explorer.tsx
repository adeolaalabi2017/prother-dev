"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Scale,
  TrendingUp,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "./categories";
import { useExplorer } from "./explorer-store";
import { ToolLogo } from "./tool-logo";
import { POPULAR_SHOWDOWNS } from "@/lib/showdowns";
import { TOPICS } from "@/lib/topics";
import type { SearchToolHit } from "@/lib/directory-types";
import {
  loadIndex,
  searchResponse,
  trendingSlugs,
  type IndexData,
} from "@/lib/client-index";

/**
 * Static-export palette: trending rows and typed results come from the
 * baked catalog (public/data/index.json, one lazy fetch) scored client-side
 * with the same relevance functions the server pre-render uses.
 */

// ── Types ────────────────────────────────────────────────────────────────

type TrendingRow = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string;
  logoUrl: string | null;
  category: { slug: string; name: string; emoji: string };
};

/** Mono right-side chip for a tool row: honest pricing, no vote counters. */
function pricingChip(model: string, price: string | null): string {
  if (model === "paid" && price) return `FROM ${price}`;
  return model.replace(/_/g, " ").toUpperCase();
}

// ── Command palette (⌘K) ────────────────────────────────────────────────
function CommandPalette() {
  const router = useRouter();
  const searchOpen = useExplorer((s) => s.searchOpen);
  const setSearch = useExplorer((s) => s.setSearch);

  const [query, setQuery] = useState("");
  // The baked catalog loads once per open; scoring 250 rows per keystroke
  // is well under a frame budget, so no debounce is needed.
  const [index, setIndex] = useState<IndexData | null>(null);

  useEffect(() => {
    if (!searchOpen || index) return;
    let alive = true;
    loadIndex()
      .then((d) => {
        if (alive) setIndex(d);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [searchOpen, index]);

  const pickTool = useCallback(
    (slug: string) => {
      setSearch(false);
      // Navigate directly to the canonical tool detail page.
      router.push(`/tools/${slug}`);
    },
    [setSearch, router],
  );

  // The palette works on every route: jump targets are real navigation.
  const goTo = useCallback(
    (href: string) => {
      setSearch(false);
      router.push(href);
    },
    [setSearch, router],
  );

  const q = query.trim();
  const shownResults: SearchToolHit[] | null =
    index && q.length >= 2 ? searchResponse(index, q).tools : null;
  const trendingRows: TrendingRow[] = index
    ? trendingSlugs(index, "week", 6)
        .map((t) => {
          const tool = index.tools.find((x) => x.slug === t.slug);
          if (!tool) return null;
          return {
            slug: tool.slug,
            name: tool.name,
            tagline: tool.tagline,
            emoji: tool.emoji,
            gradient: tool.gradient,
            logoUrl: tool.logoUrl,
            category: tool.category,
          };
        })
        .filter((r): r is TrendingRow => r !== null)
    : [];

  return (
    <CommandDialog
      open={searchOpen}
      onOpenChange={(o) => {
        setSearch(o);
        // Closing the palette starts a fresh session next time it opens.
        if (!o) {
          setQuery("");
        }
      }}
      className="border-white/10 bg-coal text-white [&_[cmdk-group-heading]]:text-white/60 [&_[cmdk-input]]:text-white [&_[cmdk-input]::placeholder]:text-white/55 [&_[cmdk-item]]:text-white/80 [&_[cmdk-item][data-selected=true]]:bg-ember/15 [&_[cmdk-item][data-selected=true]]:text-ember [&_[cmdk-separator]]:bg-white/10"
    >
      <CommandInput
        placeholder="Search tools, categories, actions…"
        onValueChange={setQuery}
      />
      <CommandList className="max-h-[420px]">
        <CommandEmpty>
          No results. Try &quot;chatbot&quot; or &quot;video&quot;.
        </CommandEmpty>

        {q.length < 2 && trendingRows.length > 0 && (
          <CommandGroup heading="Trending now">
            {trendingRows.map((r) => (
              <CommandItem
                key={r.slug}
                value={`${r.name} ${r.tagline} ${r.category.name}`}
                onSelect={() => pickTool(r.slug)}
              >
                <TrendingUp aria-hidden className="text-ember/85" />
                <ToolLogo
                  slug={r.slug}
                  name={r.name}
                  logoUrl={r.logoUrl}
                  emoji={r.emoji}
                  gradient={r.gradient}
                  size="xs"
                />
                <span className="font-semibold">{r.name}</span>
                <span className="truncate text-white/60">{r.tagline}</span>
                <span className="ml-auto font-mono text-xs uppercase tracking-wider text-white/60">
                  {r.category.name}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {shownResults && shownResults.length > 0 && (
          <>
            {q.length < 2 && trendingRows.length > 0 && <CommandSeparator />}
            <CommandGroup heading="Results">
              {shownResults.map((r) => (
                <CommandItem
                  key={r.slug}
                  value={`${r.name} ${r.tagline} ${r.category.name}`}
                  onSelect={() => pickTool(r.slug)}
                >
                  <ToolLogo
                    slug={r.slug}
                    name={r.name}
                    logoUrl={r.logoUrl}
                    emoji={r.emoji}
                    gradient={r.gradient}
                    size="xs"
                  />
                  <span className="font-semibold">{r.name}</span>
                  <span className="truncate text-white/60">{r.tagline}</span>
                  {r.editorsPick ? (
                    <span className="ml-auto shrink-0 font-mono text-xs uppercase tracking-wider text-ember">
                      ★ PICK
                    </span>
                  ) : (
                    <span className="ml-auto shrink-0 font-mono text-xs uppercase tracking-wider text-white/60">
                      {pricingChip(r.pricing.model, r.pricing.price)}
                    </span>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />
        <CommandGroup heading="Categories">
          {CATEGORIES.map((c) => (
            <CommandItem
              key={c.slug}
              value={`category ${c.slug} ${c.name}`}
              onSelect={() => goTo(`/categories/${c.slug}`)}
            >
              <span>{c.name}</span>
              <span className="ml-auto font-mono text-xs text-white/55">
                BROWSE
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Showdowns & Comparisons">
          {POPULAR_SHOWDOWNS.map((s) => (
            <CommandItem
              key={s.slug}
              value={`compare vs showdown ${s.title} ${s.toolA} ${s.toolB} ${s.categoryName}`}
              onSelect={() => goTo(`/compare/${s.slug}`)}
            >
              <Scale aria-hidden className="size-4 text-ember shrink-0" />
              <span className="font-semibold">{s.title}</span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-white/50">
                VS SHOWDOWN
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Curated Topics & Workflows">
          {TOPICS.map((t) => (
            <CommandItem
              key={t.slug}
              value={`topic hub ${t.name} ${t.tag} ${t.tagline}`}
              onSelect={() => goTo(`/topics/${t.slug}`)}
            >
              <span className="font-semibold">{t.name}</span>
              <span className="truncate text-white/60">{t.tagline}</span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-white/50">
                TOPIC
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            value="read the standards quality bar"
            onSelect={() => goTo("/about#standards")}
          >
            <Check aria-hidden />
            <span>Read the standards</span>
          </CommandItem>
          <CommandItem
            value="browse the directory all tools"
            onSelect={() => goTo("/tools")}
          >
            <ArrowRight aria-hidden />
            <span>Browse the directory</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

// ── Mounted-once explorer + ⌘K shortcut ──────────────────────────────────

export function ToolExplorer() {
  const router = useRouter();
  const setSearch = useExplorer((s) => s.setSearch);

  // ⌘K / ctrl+K opens the command palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearch]);

  // ⌘⇧A / ctrl+⇧A navigates to the admin console route.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "a"
      ) {
        e.preventDefault();
        router.push("/admin");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  // Legacy shared links (?cat=<slug>) used to filter the retired homepage
  // feed: they now land on the matching category page instead.
  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("cat");
    if (cat && CATEGORIES.some((c) => c.slug === cat)) {
      const t = window.setTimeout(() => {
        router.replace(`/categories/${cat}`);
      }, 0);
      return () => window.clearTimeout(t);
    }
  }, [router]);

  return <CommandPalette />;
}
