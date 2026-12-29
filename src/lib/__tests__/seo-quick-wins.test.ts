import { describe, expect, test } from "bun:test";
import {
  COMPARE_OVERRIDES,
  POST_OVERRIDES,
  TOOL_OVERRIDES,
  compareSeoOverride,
  postSeoOverride,
  relatedLinksFor,
  toolSeoOverride,
  type SeoOverride,
} from "@/lib/seo-quick-wins";

const ALL: [string, Record<string, SeoOverride>][] = [
  ["tool", TOOL_OVERRIDES],
  ["compare", COMPARE_OVERRIDES],
  ["post", POST_OVERRIDES],
];

describe("SEO quick-win overrides", () => {
  test("titles stay within 60 characters and descriptions within 160", () => {
    for (const [kind, map] of ALL) {
      for (const [slug, override] of Object.entries(map)) {
        expect(override.title.length, `${kind}:${slug} title`).toBeLessThanOrEqual(60);
        expect(override.description.length, `${kind}:${slug} description`).toBeLessThanOrEqual(160);
      }
    }
  });

  test("copy has no em-dashes or en-dashes and answers are complete", () => {
    for (const [kind, map] of ALL) {
      for (const [slug, override] of Object.entries(map)) {
        const blob = JSON.stringify(override);
        expect(blob.includes("\u2014"), `${kind}:${slug} em-dash`).toBe(false);
        expect(blob.includes("\u2013"), `${kind}:${slug} en-dash`).toBe(false);
        expect(override.quickAnswer?.heading.length ?? 0, `${kind}:${slug} heading`).toBeGreaterThan(4);
        expect(override.quickAnswer?.lead.length ?? 0, `${kind}:${slug} lead`).toBeGreaterThan(40);
        expect(override.quickAnswer?.points.length ?? 0, `${kind}:${slug} points`).toBeGreaterThan(0);
      }
    }
  });

  test("lookups resolve and related links are root-relative", () => {
    expect(toolSeoOverride("hedr")?.title).toContain("Hedr AI");
    expect(compareSeoOverride("deepseek-harness-vs-lm-studio")?.title).toContain("LM Studio");
    expect(postSeoOverride("claude-haiku-5-5-benchmarks-and-pricing")?.title).toContain("Pricing");
    for (const [kind, slug] of [
      ["tool", "langchain"],
      ["compare", "lm-studio-vs-ollama"],
      ["post", "state-of-ai-tooling-december-2026"],
    ] as const) {
      const links = relatedLinksFor(kind, slug);
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        expect(link.href.startsWith("/")).toBe(true);
        expect(link.anchor.length).toBeGreaterThan(2);
      }
    }
  });
});
