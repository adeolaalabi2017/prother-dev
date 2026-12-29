/**
 * Batch Ingestion: Crystal (single entry).
 *
 * Verified on 2026-12-29 against canonical sources:
 * - Official site: https://crystal.design
 * - Official repo: https://github.com/crystal-inc/crystal (AGPL-3.0, 115 stars)
 * - Social: https://x.com/crystal_dsgn
 *
 * Adheres strictly to AGENTS.md:
 * - Authentic brand asset committed to public/logos/crystal.svg (extracted from
 *   https://crystal.design/icon.svg, placed on a #0D0E12 dark rounded plate)
 * - Zero em-dashes or en-dashes anywhere
 * - Honest pricing classification (open_source)
 * - Full feature set and editorial copy populated at entry time
 */

export const NOW = Date.now();

// D1 category id for generative-content (same category as Open Design, v0, Lovable, Recraft).
export const D1_GENERATIVE_CONTENT = "k175btb2w538a03m53m4e9yaj18f3frz";

export const TOOLS_CRYSTAL = [
  {
    id: "cmcrystal26de00001",
    slug: "crystal",
    name: "Crystal",
    tagline:
      "Open-source AI design tool with a built-in agent that edits real layers, frames, and components",
    description:
      "Crystal is a free, open-source interface design tool built from the ground up to work with AI coding agents like Claude Code, Codex, Gemini CLI, Mistral Vibe, and OpenCode. Local-first on macOS with Figma import, GPU shader effects, and an unlimited MCP server.",
    websiteUrl: "https://crystal.design",
    docsUrl: "https://github.com/crystal-inc/crystal",
    githubUrl: "https://github.com/crystal-inc/crystal",
    twitterUrl: "https://x.com/crystal_dsgn",
    categoryId: D1_GENERATIVE_CONTENT,
    pricingModel: "open_source",
    startingPrice: "Free",
    pricingNote:
      "Free and open source under the GNU AGPL v3 license. Every feature is included with no seats or plans. Bring your own coding agent subscription or API key (Claude Code, Codex, Gemini CLI, Mistral Vibe, OpenCode, and others); no extra credits or second bill required.",
    hasApi: false,
    logoEmoji: "💎",
    logoGradient: "from-zinc-700 to-zinc-950",
    logoUrl: "/logos/crystal.svg",
    tagsPipe:
      "design|ui-design|open-source|agents|mcp|figma-alternative|local-first|macos|gpu-effects",
    makerHandle: "@crystal_dsgn",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      License: "GNU AGPL v3 (open source)",
      Platform: "macOS (Apple Silicon and Intel); Windows in development",
      "AI Agents":
        "Claude Code, Codex, Gemini CLI, Mistral Vibe, OpenCode, and 35+ coding agents",
      "MCP Server": "Free, unlimited MCP server for connecting your own agents",
      "Design System":
        "Components, variants, tokens, auto layout, constraints, and column grids",
      "Themes": "Light and dark themes from a single token set",
      "GPU Effects":
        "Agent-written GPU shader programs for fills, lighting, grain, and motion",
      "Figma Import": "Import existing Figma files directly",
      Storage: "Local-first library stored on disk; opens offline",
    },
    editorial: {
      longDescription:
        "Crystal is a free, open-source interface design tool built for working directly alongside AI agents. Instead of generating flat screenshots, you and the agent collaborate on the same canvas inside real layers, frames, components, variants, and design tokens, so every generated layout stays fully editable by hand.\n\nThe editor brings your existing coding agent setup straight into the design workspace. Connect Claude Code, Codex, Gemini CLI, Mistral Vibe, OpenCode, or dozens of other agents using your own subscription or API key, with no separate credit system or second bill. Crystal also ships a free, unlimited MCP server so any MCP-compatible client can read and edit the canvas.\n\nCore interface design primitives behave as designers expect: auto layout, constraints, column grids, reusable components and variants, and light and dark themes powered by one token set. You can import existing Figma files to bring ongoing projects into Crystal.\n\nIts native renderer goes beyond standard vector editors with GPU effects: small programs the agent writes for fills, lighting, grain, or pointer-reactive motion, with exposed parameters tunable in the properties panel.\n\nCrystal is a local-first Mac app supporting both Apple Silicon and Intel (with a Windows version in development). Design files live in a library on your disk and open offline without uploading to Crystal's servers; your chosen AI provider only receives what the agent sends. Source code is published on GitHub under GNU AGPL v3.",
      useCases: [
        {
          title: "Design real UI layers with your coding agent",
          body: "Describe a screen or flow and let Claude Code, Codex, or Gemini CLI build editable frames, components, and auto layout directly on the canvas.",
        },
        {
          title: "Create interactive GPU fills and motion effects",
          body: "Ask the agent to write custom shader effects for light, grain, and pointer-reactive surfaces, then fine-tune exposed controls in the properties panel.",
        },
        {
          title: "Keep design files local and migrate from Figma",
          body: "Import existing Figma files into a local-first library on your Mac that works offline with zero seat limits or vendor lock-in.",
        },
      ],
      pros: [
        "100% free and open source under GNU AGPL v3 with no seat limits or plans",
        "Works with your existing agent (Claude Code, Codex, Gemini CLI, OpenCode, and 35+ others) plus unlimited MCP",
        "Edits real layers, components, variants, tokens, and auto layout instead of flat mockups",
        "Local-first storage on disk with offline access and Figma file import",
      ],
      cons: [
        "Currently macOS only (Windows version is still in development)",
        "GNU AGPL v3 license is copyleft for modified redistributed versions",
        "Requires bringing your own AI agent subscription or API key for agent features",
      ],
      alternatives: ["open-design", "v0", "lovable"],
      pricingChecked: true,
    },
  },
];

export function generateD1Statements() {
  const statements: { deleteSql: string; deleteParam: string; insertSql: string; insertParams: unknown[] }[] = [];

  for (const tool of TOOLS_CRYSTAL) {
    const deleteSql = `DELETE FROM tools WHERE slug = ? OR id = ?;`;
    const deleteParam = tool.slug;

    const insertSql = `
      INSERT INTO tools (
        id, slug, name, tagline, description, website_url,
        logo_emoji, logo_gradient, logo_url, screenshot_urls_json,
        long_description, use_cases_json, pros_json, cons_json, alternatives_json,
        pricing_checked_at, content_updated_at, pricing_model, starting_price, pricing_note,
        has_api, github_url, docs_url, twitter_url, tags_json, features_json,
        maker_email, track, editors_pick, curated, claimed, maker_handle,
        status, pinned, verified_at, category_id, submission_id,
        comment_count, review_count, rating_sum_x100, legacy_id, created_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?
      );
    `;

    const insertParams = [
      tool.id,
      tool.slug,
      tool.name,
      tool.tagline,
      tool.description,
      tool.websiteUrl,
      tool.logoEmoji,
      tool.logoGradient,
      tool.logoUrl,
      JSON.stringify([]),
      tool.editorial.longDescription,
      JSON.stringify(tool.editorial.useCases),
      JSON.stringify(tool.editorial.pros),
      JSON.stringify(tool.editorial.cons),
      JSON.stringify(tool.editorial.alternatives),
      NOW,
      NOW,
      tool.pricingModel,
      tool.startingPrice,
      tool.pricingNote,
      tool.hasApi ? 1 : 0,
      tool.githubUrl ?? null,
      tool.docsUrl,
      tool.twitterUrl ?? null,
      JSON.stringify(tool.tagsPipe.split("|")),
      JSON.stringify(tool.features),
      null,
      "editor_seed",
      tool.editorsPick ? 1 : 0,
      tool.curated ? 1 : 0,
      0,
      tool.makerHandle,
      tool.status,
      0,
      NOW,
      tool.categoryId,
      null,
      0,
      0,
      0,
      tool.id,
      NOW,
    ];

    statements.push({ deleteSql, deleteParam, insertSql, insertParams });
  }

  return statements;
}

export function checkInvariants(obj: unknown, pathStr = ""): void {
  if (typeof obj === "string") {
    if (obj.includes("—") || obj.includes("–")) {
      throw new Error(`Banned dash found at ${pathStr}: ${obj}`);
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((item, i) => checkInvariants(item, `${pathStr}[${i}]`));
  } else if (typeof obj === "object" && obj !== null) {
    Object.entries(obj).forEach(([k, v]) => checkInvariants(v, `${pathStr}.${k}`));
  }
}
