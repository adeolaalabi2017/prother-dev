import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { getTopicGuide } from "@/lib/topic-guides";
import { showdownEditorialFor } from "@/lib/showdown-editorial";
import {
  COMPARE_OVERRIDES,
  TOOL_OVERRIDES,
  relatedLinksFor,
  type SeoOverride,
} from "@/lib/seo-quick-wins";

const CLUSTER_TERMS = [
  "ai coding assistant",
  "ai coding agent",
  "best ai coding agent",
  "coding agent",
  "ai coder",
  "ai code ide",
];

describe("deferred GSC page-2+ work", () => {
  test("topic coding is a complete hub covering the query cluster", () => {
    const guide = getTopicGuide("coding");
    expect(guide).toBeDefined();
    const blob = JSON.stringify(guide).toLowerCase();
    for (const term of CLUSTER_TERMS) {
      expect(blob, `missing cluster term: ${term}`).toContain(term);
    }
    expect(blob).not.toContain("\u2014");
    expect(blob).not.toContain("\u2013");
    expect(guide!.sections.length).toBeGreaterThanOrEqual(3);
    expect(guide!.picks?.length).toBeGreaterThanOrEqual(4);
    for (const pick of guide!.picks ?? []) {
      expect(pick.slug.length).toBeGreaterThan(1);
      expect(pick.note.length).toBeGreaterThan(20);
    }
  });

  test("tool rewrites include the required exact-phrase sections", () => {
    const polymer = TOOL_OVERRIDES.polymer;
    const rekognition = TOOL_OVERRIDES["amazon-rekognition"];
    const flow = TOOL_OVERRIDES["google-flow-music"];
    const prompt = TOOL_OVERRIDES["prompt-library"];

    expect(polymer?.sections?.[0]?.heading.toLowerCase()).toContain("development software");
    expect(rekognition?.sections?.[0]?.heading.toLowerCase()).toContain("pricing");
    expect(rekognition?.sections?.[0]?.heading.toLowerCase()).toContain("use cases");
    expect(flow?.sections?.[0]?.heading.toLowerCase()).toContain("commercially");
    expect(prompt?.sections?.[0]?.heading).toBe("UI prompt library for vibe coders");
  });

  test("compare pages gained extra FAQs and direct answers", () => {
    const claude = showdownEditorialFor("chatgpt", "claude");
    const perplexity = showdownEditorialFor("chatgpt", "perplexity");
    const ollama = showdownEditorialFor("ollama", "vllm");
    expect(claude?.faq.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(perplexity?.faq.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(ollama?.faq.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(JSON.stringify(ollama)).not.toContain("\u2014");
    expect(JSON.stringify(ollama)).not.toContain("\u2013");
    expect(COMPARE_OVERRIDES["chatgpt-vs-claude"]?.quickAnswer?.heading.toLowerCase()).toContain("claude vs chatgpt");
    expect(COMPARE_OVERRIDES["chatgpt-vs-perplexity"]?.quickAnswer?.heading.toLowerCase()).toContain("perplexity vs chatgpt");
  });

  test("internal links point from relevant source pages to every target", () => {
    const expectations: [string, string, string][] = [
      ["tool", "cursor", "/topics/coding"],
      ["tool", "claude-code", "/topics/coding"],
      ["tool", "windsurf", "/topics/coding"],
      ["tool", "roo-code", "/topics/coding"],
      ["tool", "v0", "/tools/prompt-library"],
      ["tool", "claude-code", "/tools/prompt-library"],
      ["tool", "hex", "/tools/polymer"],
      ["tool", "tableau-pulse", "/tools/polymer"],
      ["tool", "supervision", "/tools/amazon-rekognition"],
      ["tool", "roboflow", "/tools/amazon-rekognition"],
      ["tool", "suno", "/tools/google-flow-music"],
      ["tool", "elevenlabs", "/tools/google-flow-music"],
      ["tool", "ollama", "/compare/ollama-vs-vllm"],
      ["tool", "lm-studio", "/compare/ollama-vs-vllm"],
      ["tool", "vllm", "/compare/ollama-vs-vllm"],
      ["tool", "claude", "/compare/chatgpt-vs-claude"],
      ["tool", "chatgpt", "/compare/chatgpt-vs-claude"],
      ["tool", "chatgpt", "/compare/chatgpt-vs-perplexity"],
      ["tool", "perplexity", "/compare/chatgpt-vs-perplexity"],
      ["compare", "cursor-vs-windsurf", "/topics/coding"],
      ["compare", "aider-vs-cline", "/topics/coding"],
      ["compare", "lm-studio-vs-ollama", "/compare/ollama-vs-vllm"],
    ];
    for (const [kind, slug, href] of expectations) {
      const links = relatedLinksFor(kind as "tool" | "compare", slug);
      expect(
        links.some((link) => link.href === href),
        `${kind}:${slug} missing link to ${href}`,
      ).toBe(true);
    }
  });

  test("/submit is a real landing page, not a redirect", () => {
    const redirects = readFileSync(
      join(import.meta.dir, "../../../public/_redirects"),
      "utf8",
    );
    expect(redirects).not.toMatch(/^\/submit\s+/m);
    const submitSource = readFileSync(
      join(import.meta.dir, "../../app/submit/page.tsx"),
      "utf8",
    );
    expect(submitSource).toContain("makers@prother.dev");
    expect(submitSource).not.toContain("<form");
  });

  test("all override sections are complete and dash-free", () => {
    const all: Record<string, SeoOverride>[] = [TOOL_OVERRIDES, COMPARE_OVERRIDES];
    for (const map of all) {
      for (const [slug, override] of Object.entries(map)) {
        for (const section of override.sections ?? []) {
          expect(section.heading.length, `${slug} section heading`).toBeGreaterThan(8);
          const body = JSON.stringify(section);
          expect(body.includes("\u2014"), `${slug} em-dash`).toBe(false);
          expect(body.includes("\u2013"), `${slug} en-dash`).toBe(false);
        }
      }
    }
  });
});
