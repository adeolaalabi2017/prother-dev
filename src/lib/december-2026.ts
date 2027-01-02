/**
 * Shared registry for the December 2026 hub page and its inbound links.
 * Tool slugs match the 21 live listings added in December 2026: the 20
 * December launch-round tools plus Crystal, added December 29, 2026. Compare
 * slugs match POPULAR_SHOWDOWNS entries added alongside them.
 *
 * AGENTS.md typography: zero em-dashes or en-dashes in any string.
 */

export const DEC_2026_ARTICLE = {
  slug: "state-of-ai-tooling-december-2026",
  title: "State of AI tooling: December 2026",
  excerpt:
    "A look at the 21 AI tools added to Prother in December 2026: flat flagship token pricing, Nano Banana 3 layered image costs, and production agent runtimes.",
  readingMinutes: 6,
  image: "/journal/state-of-ai-tooling-december-2026/december-2026-api-pricing.png",
  imageAlt:
    "Dec 2026 API prices: flagship output is $10 to $40 per 1M tokens; Nano Banana 3 runs $0.0336 to $0.3402 per image.",
} as const;

/** December 2026 listings in display order, grouped by category slug. */
export const DEC_2026_TOOL_GROUPS: { categorySlug: string; slugs: string[] }[] = [
  {
    categorySlug: "ai-models",
    slugs: [
      "gpt-6-3-astra",
      "gpt-6-2-astra",
      "gpt-6-2-sol",
      "gemini-4-carbon",
      "gemini-4-argon",
      "muse-wonder",
      "muse-ember-1-1",
      "nano-banana-3",
      "cloudflare-clef",
      "nova-2-5-sonic",
      "azure-ai-speech-llm",
      "genie-4",
      "embeddinggemma-2",
      "nemotron-3-5-bolt-e4b",
      "nemotron-3-5-super-vl",
      "lfm3",
      "gpt-6-1-terra",
    ],
  },
  {
    categorySlug: "automation",
    slugs: ["agenta"],
  },
  {
    categorySlug: "dev-platforms",
    slugs: ["strands-agents", "bedrock-agentcore"],
  },
  {
    // Crystal joined on December 29, 2026, after the original December launch round.
    categorySlug: "generative-content",
    slugs: ["crystal"],
  },
];

export const DEC_2026_TOOL_SLUGS: string[] = DEC_2026_TOOL_GROUPS.flatMap(
  (g) => g.slugs,
);

/** New pairwise comparisons pairing December tools with comparable listings. */
export const DEC_2026_COMPARE_SLUGS: { slug: string; title: string; note: string }[] = [
  {
    slug: "claude-opus-5-5-vs-gpt-6-3-astra",
    title: "Claude Opus 5.5 vs GPT-6.3 Astra",
    note: "Established Anthropic flagship at $15 / $75 per million tokens against OpenAI's newer flagship at $8 / $40 with a 1.05M-token window.",
  },
  {
    slug: "gemini-4-carbon-vs-gpt-6-3-astra",
    title: "Gemini 4 Carbon vs GPT-6.3 Astra",
    note: "Half the published token rates, but Carbon is gated through the Fairwind Program while Astra is generally available.",
  },
  {
    slug: "gpt-6-2-sol-vs-haiku-5-5",
    title: "GPT-6.2 Sol vs Claude Haiku 5.5",
    note: "OpenAI's $2 / $10 everyday model with a 1,050,000-token context against a $0.10 / $0.50 small model.",
  },
  {
    slug: "haiku-5-5-vs-muse-ember-1-1",
    title: "Claude Haiku 5.5 vs Muse Ember 1.1",
    note: "Two low-cost subagent models: $0.10 / $0.50 with computer-use scores against $0.07 / $0.35 with a 1M-token multimodal context.",
  },
  {
    slug: "agenta-vs-coze",
    title: "Agenta vs Coze",
    note: "MIT-licensed, self-hostable agent platform against a free-tier visual bot builder with limited self-hosting.",
  },
  {
    slug: "langgraph-vs-strands-agents",
    title: "LangGraph vs Strands Agents",
    note: "Python graph framework from the LangChain world against a TypeScript, Python, and Rust toolkit with harness, sandbox, evals, and voice.",
  },
  {
    slug: "bedrock-agentcore-vs-digitalocean-agents",
    title: "Amazon Bedrock AgentCore vs DigitalOcean Managed Agents",
    note: "Agent-specific AWS runtime, memory, and gateway services against simple managed compute from about $12 per month.",
  },
  {
    slug: "midjourney-vs-nano-banana-3",
    title: "Midjourney vs Nano Banana 3",
    note: "A $10 per month art-direction subscription with no official API against a $0.034 per 1K image editing API with layered SVG output.",
  },
];
