/**
 * Batch Ingestion: Agenta (single entry).
 *
 * Requested by Zeus on behalf of the user on 2026-12-19. Every spec below was
 * re-verified on 2026-12-19 against the canonical sources: the official site
 * (https://agenta.ai, fetched with its markdown representation), the official
 * pricing page (https://agenta.ai/pricing), and the open-source repository
 * (https://github.com/Agenta-AI/agenta, MIT license, 5k stars). Nothing was
 * invented; anything not verifiable from those sources is left out.
 *
 * Positioning follows the vendor's own words: Agenta is the open-source agent
 * platform (an agent workspace), not a model provider or model host.
 *
 * Adheres strictly to AGENTS.md:
 * - Authentic brand asset committed to public/logos/agenta.svg (extracted from
 *   the vendor's own repo: web/website/public/favicon.svg, a 512x512 vector
 *   with the dark rounded plate and the official mark)
 * - Zero em-dashes or en-dashes anywhere
 * - Honest pricing classifications (free | freemium | paid | open_source)
 * - Feature data populated at entry time (no new thin page)
 */

export const NOW = Date.now();

// D1 category ids (categories table in the prother D1 database)
// Agenta sits in the same category as the other agent platforms already in the
// directory (Openbot, Openclaw, Manus, Cue Agents): automation.
export const D1_AUTOMATION = "k1735pwyqnwk3s653tfkhtbn7n8f2wqe";

export const TOOLS_AGENTA = [
  {
    id: "cmagenta26de000001",
    slug: "agenta",
    name: "Agenta",
    tagline:
      "Open-source agent platform where teams build agents by chat and deploy them to Slack, Teams, or WhatsApp",
    description:
      "Agenta is the open-source agent platform: build agents and automations by chatting, work with them in a shared workspace, and deploy to Slack, Microsoft Teams, Discord, WhatsApp, Telegram, or a website widget. MIT licensed and self-hostable, or hosted at cloud.agenta.ai.",
    websiteUrl: "https://agenta.ai",
    docsUrl: "https://agenta.ai/docs",
    githubUrl: "https://github.com/Agenta-AI/agenta",
    categoryId: D1_AUTOMATION,
    pricingModel: "open_source",
    startingPrice: "Free to self-host",
    pricingNote:
      "Open source under the MIT license and free to self-host with Docker Compose. Hosted Agenta Cloud starts free (Hobby: 75 credits a day, up to 10 days a month); paid plans are Starter at $29 per month and Business at $299 per month, with unlimited users and no per-seat price. Credits pay for included model use and agent runtime, and extra credits cost $10 per 1,000.",
    hasApi: true,
    logoEmoji: "🤖",
    logoGradient: "from-slate-500 to-zinc-800",
    logoUrl: "/logos/agenta.svg",
    tagsPipe:
      "automation|agent-platform|open-source|agents|automations|self-hosted|integrations|mcp|slack|teams",
    makerHandle: "@agenta_ai",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      License: "MIT (open source)",
      "Self-Hosting": "Docker Compose, or Kubernetes (beta)",
      "Hosted Version": "Agenta Cloud at cloud.agenta.ai (free Hobby plan)",
      API: "REST API with US and EU base URLs; OpenAPI spec at agenta.ai/openapi.json",
      "Python SDK": "pip install agenta",
      Models:
        "A ChatGPT or Claude subscription, API keys (OpenAI, Anthropic, Gemini, xAI, OpenRouter), OpenAI-compatible endpoints, or self-hosted models via Ollama",
      Integrations: "1,000+ apps and MCP servers through the MCP gateway",
      "Deployment Channels":
        "Slack, Microsoft Teams, Discord, WhatsApp, Telegram, website chat widget",
    },
    editorial: {
      longDescription:
        "Agenta is an open-source agent platform: a workspace where a team builds agents and automations by chatting with them. You describe a job in plain words, connect the apps the agent needs, and improve it by correcting it in chat; every correction updates the agent's instructions as a new version you can roll back to.\n\nAutomations run an agent on a schedule (cron) or when a trigger fires in a connected app, such as a new Zendesk ticket or a Slack mention, and every run is logged. Each agent gets its own browser and file storage, and consequential actions can require a human approval before they run. Agents can stay private or be shared with the team, and per-agent analytics show runs, success rate, and spend.\n\nModel choice is open: use the ChatGPT or Claude plan you already pay for, connect API keys (OpenAI, Anthropic, Google Gemini, xAI, OpenRouter), point at any OpenAI-compatible endpoint, or run self-hosted models with Ollama. Hosted plans also include Agenta's own models, which run on credits. More than 1,000 app integrations and MCP servers connect through the MCP gateway, and credentials live in a secret vault that tools use without the values ever showing in chats or logs.\n\nAgents publish where people already are: Slack, Microsoft Teams, Discord, WhatsApp, Telegram, or a website chat widget. Ready-made agents for engineering, sales, marketing, support, knowledge, and operations work are in the template marketplace at agenta.ai/marketplace.\n\nAgenta is open source under the MIT license and self-hosts with Docker Compose or Kubernetes (beta). A hosted version runs at cloud.agenta.ai: the Hobby plan is free, Starter is $29 per month, and Business is $299 per month, all with unlimited users, projects, agents, and automations and no per-seat price; consumption is credit based, paying for included model use and agent runtime. Programmatic access goes through a REST API (US and EU base URLs), an OpenAPI spec at agenta.ai/openapi.json, and a Python SDK (pip install agenta).",
      useCases: [
        {
          title: "Turn recurring team work into automations",
          body: "Schedule a competitor digest for every Monday, or run an agent when a ticket or Slack mention arrives, with every run logged.",
        },
        {
          title: "Give a team, or a client, one shared agent",
          body: "Several people work with the same agent in a shared workspace, then publish it to Slack, Teams, WhatsApp, or a website widget.",
        },
        {
          title: "Start fast from ready-made agent templates",
          body: "Copy a template for lead qualification, PR review, or support replies from the marketplace and connect your own apps.",
        },
      ],
      pros: [
        "Open source under the MIT license, self-hostable with Docker Compose or Kubernetes (beta)",
        "Any model: your ChatGPT or Claude subscription, API keys, OpenAI-compatible endpoints, or Ollama",
        "Multiplayer workspace: shared agents, sessions, and files with per-agent access control",
        "Approvals before consequential actions, per-agent analytics, and versioned instructions with rollback",
      ],
      cons: [
        "Hosted plans pay with credits for included model use and agent runtime, so spend needs a credit read",
        "Self-hosting means operating the platform yourself (Docker Compose, or Kubernetes in beta)",
        "Not a model provider: bring your own keys, subscriptions, or use the hosted included models",
      ],
      alternatives: ["openbot", "openclaw", "manus"],
      pricingChecked: true,
    },
  },
];

export function generateD1Statements() {
  const statements: { deleteSql: string; deleteParam: string; insertSql: string; insertParams: unknown[] }[] = [];

  for (const tool of TOOLS_AGENTA) {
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
      null,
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
