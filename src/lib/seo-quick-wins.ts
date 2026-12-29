/**
 * Curated quick-win on-page refinements from Search Console performance data
 * (Dec 29, 2026 review, 3-month window Sep 28 - Dec 27, 2026).
 *
 * Every title, description, and answer below is grounded in the tool's
 * verified Prother listing. No prices, benchmarks, or claims are invented.
 * Typography: zero em-dashes or en-dashes in any string in this file.
 */

export type QuickAnswer = {
  heading: string;
  lead: string;
  points: string[];
};

export type SeoOverride = {
  /** Full metadata title, including the site suffix. */
  title: string;
  /** Meta description, kept within 160 characters. */
  description: string;
  quickAnswer?: QuickAnswer;
};

export type RelatedLink = {
  href: string;
  anchor: string;
  note: string;
};

export type PageKind = "tool" | "compare" | "post";

export const TOOL_OVERRIDES: Record<string, SeoOverride> = {
  hedr: {
    title: "Hedr AI: Multi-Agent Swarm Orchestration Platform | Prother",
    description:
      "Hedr (Hedr AI) orchestrates multi-agent swarms from one control plane: visual DAG debugging, state persistence, retries, and per-agent token budgets. Free tier.",
    quickAnswer: {
      heading: "What is Hedr AI?",
      lead:
        "Hedr is a multi-agent swarm coordination and workflow management platform for engineering teams. It gives teams one control plane to define roles, handoffs, and feedback loops across autonomous agents, then monitor and debug runs in real time.",
      points: [
        "Visual DAG map of live agent handoffs and communications",
        "Built-in state persistence and retry controls",
        "Granular cost and token budget management per agent node",
        "Free tier for personal agent swarms; API available",
      ],
    },
  },
  "libraries-dev": {
    title: "Libraries.dev: React Motion UI for AI Agents | Prother",
    description:
      "Libraries.dev is a free, MIT-licensed React UI motion suite for AI agents: thinking orbs, voice glows, border beams, and metal shaders. Zero dependencies.",
    quickAnswer: {
      heading: "What is Libraries.dev?",
      lead:
        "Libraries.dev is an open-source suite of motion-first React UI libraries by Jakub Antalik, built for AI agent and developer interfaces. The packages are zero-dependency and ship with skill instructions so AI coding agents can install and configure them.",
      points: [
        "Free and open source under the MIT license, including commercial use",
        "Packages include Border Beam, Thinking Orbs, Voice Glow, Liquid Metal shaders, and bot avatars",
        "React 18+ components with zero runtime dependencies",
        "Installable through Claude Code and Cursor agent skills",
      ],
    },
  },
  "reason-1-0": {
    title: "Reason 1.0: AI Software Engineer for GitHub Issues | Prother",
    description:
      "Reason 1.0 is an autonomous GitHub coding agent: assign an issue, get a PR with recordings, terminal logs, and tested diffs. Usage-based pricing; MCP plugins.",
    quickAnswer: {
      heading: "What is Reason 1.0?",
      lead:
        "Reason 1.0 is an autonomous software engineer and cloud coding agent by Reason Machines. It connects to GitHub repositories, works inside isolated sandbox computers, runs test fixtures, diagnoses root causes, and returns evidence-backed pull requests.",
      points: [
        "Every pull request includes screen recordings, terminal logs, and tested diffs",
        "Official publisher-owned MCP plugins for Claude Code and OpenAI Codex",
        "Listing cites up to 39% faster median solving time on DeepSWE v1.1",
        "Usage-based pricing; the listing notes $1,000 in YC founder credits",
      ],
    },
  },
  "liquid-d1": {
    title: "Liquid D1 (LFM D1): Liquid AI Edge Decision Model | Prother",
    description:
      "Liquid D1 (LFM D1) is Liquid AI's non-autoregressive state-space model for real-time edge decisions, robotics, and low-latency streams. Developer preview API.",
    quickAnswer: {
      heading: "What is Liquid D1 (LFM D1)?",
      lead:
        "Liquid D1 (LFM D1) is Liquid AI's non-autoregressive, state-space Liquid Foundation Model built for real-time edge decision making. Its hybrid architecture processes continuous signals with low latency and a small memory footprint for robotics and edge devices.",
      points: [
        "Non-autoregressive architecture for sub-millisecond step inference, per the listing",
        "Designed for edge devices, robotics, and continuous-time sequence reasoning",
        "Developer preview API with free tier allocation",
        "Also see Liquid AI's open-weight LFM3 family on Prother",
      ],
    },
  },
  "maus-bot": {
    title: "Maus Bot: Local Multi-Agent Desktop with MCP | Prother",
    description:
      "Maus Bot is a free, MIT-licensed desktop workspace for local multi-agent chats. Connect Ollama or LM Studio models, add MCP servers, and keep data local.",
    quickAnswer: {
      heading: "What is Maus Bot?",
      lead:
        "Maus Bot is an open-source desktop chat environment for running local multi-agent teams. It connects to local models through Ollama or LM Studio (plus cloud providers) and links to databases, codebases, and developer tools through Model Context Protocol (MCP) servers.",
      points: [
        "MIT license with no subscription or telemetry fees",
        "Runs on macOS, Windows, and Linux",
        "Native Model Context Protocol (MCP) server integration",
        "Supports custom agent personas and strict prompt sandboxing",
      ],
    },
  },
  "minimax-m3-1-flash": {
    title: "MiniMax M3.1 Flash: Fast Multimodal Coding Model | Prother",
    description:
      "MiniMax M3.1 Flash is a low-latency multimodal model for coding agents, document parsing, and real-time chat. Tool calling, OpenAI-compatible API, free trial.",
    quickAnswer: {
      heading: "What is MiniMax M3.1 Flash?",
      lead:
        "MiniMax M3.1 Flash is MiniMax's low-latency multimodal model for high-throughput coding agent tasks, rapid document parsing, and real-time streaming. It supports tool calling and OpenAI-compatible API endpoints for drop-in use in agent frameworks.",
      points: [
        "Multimodal input covering images, documents, and code",
        "OpenAI-compatible API with tool calling",
        "Free trial credits, then usage-based API pricing",
        "Open weights on Hugging Face; context window and parameters are undisclosed",
      ],
    },
  },
  boat: {
    title: "boat: Persistent Linux VMs for AI Agents | Prother",
    description:
      "boat provides persistent Ubuntu VMs for AI agents with root SSH, Docker, a 60fps desktop, and disk-level forking. Free 7-day trial; paid plans from $20/mo.",
    quickAnswer: {
      heading: "What is boat?",
      lead:
        "boat is sandbox infrastructure for AI agents: persistent Ubuntu virtual machines with root SSH access, Docker, a 60fps remote desktop, and pre-installed developer runtimes. Agents can work continuously, and disk-level snapshots fork active machines for parallel exploration.",
      points: [
        "Persistent Linux VMs instead of ephemeral sandboxes",
        "Docker, VS Code, Chrome, GitHub CLI, Rust, Node.js, and Bun pre-installed",
        "Instant disk-level snapshot forking for parallel agent runs",
        "7-day free trial with 25 compute hours; paid plans from $20/month with per-second billing",
      ],
    },
  },
  xiryn: {
    title: "Xiryn: Open-Source AI Agent in Local Docker | Prother",
    description:
      "Xiryn is a free, open-source AI agent in an isolated Docker Linux desktop. It browses, codes, and runs tasks locally with Telegram control and zero telemetry.",
    quickAnswer: {
      heading: "What is Xiryn?",
      lead:
        "Xiryn is a free, open-source personal AI agent that runs inside an isolated Linux desktop container with Docker. It handles web browsing, form filling, coding, and deep research in the background without taking over your mouse or screen, and its histories and API keys stay on your local filesystem.",
      points: [
        "Free and open source; use local Ollama models or bring your own cloud API keys",
        "Docker sandbox keeps agent work separate from your desktop",
        "Zero cloud telemetry; conversation histories and keys stay local",
        "Monitor and approve actions remotely through Telegram",
        "Source code lives on GitHub at SouravBeraAkaSpeed/xiryn",
      ],
    },
  },
};

export const COMPARE_OVERRIDES: Record<string, SeoOverride> = {
  "deepseek-harness-vs-lm-studio": {
    title: "DeepSeek Harness vs LM Studio: Run vs Benchmark | Prother",
    description:
      "LM Studio runs open LLMs locally with an OpenAI-compatible server; DeepSeek Harness benchmarks DeepSeek models. Compare pricing, features, and use cases.",
    quickAnswer: {
      heading: "DeepSeek Harness vs LM Studio: the quick answer",
      lead:
        "They cover different stages of a local-AI workflow. LM Studio is a desktop app for downloading, running, and serving open LLMs locally with an OpenAI-compatible API. DeepSeek Harness is an evaluation framework for repeatable regression testing of DeepSeek model checkpoints before production.",
      points: [
        "Choose LM Studio to explore and serve open models locally with a GUI",
        "Choose DeepSeek Harness to benchmark checkpoints with standardized suites and HTML/JSON reports",
        "Both are listed as free; LM Studio's listing notes a commercial license is required for business use",
        "Many teams use both: LM Studio to serve a candidate model, DeepSeek Harness to verify it",
      ],
    },
  },
  "gemini-vs-mimo-v2-6": {
    title: "Gemini vs MiMo-V2.6: Multimodal AI Comparison | Prother",
    description:
      "Gemini vs MiMo-V2.6: Gemini offers Workspace apps, 1M context, and $19.99/mo AI Pro; MiMo-V2.6 is Xiaomi's omnimodal model with free demo and pay-per-token API.",
    quickAnswer: {
      heading: "Gemini vs MiMo-V2.6: the quick answer",
      lead:
        "Both models are natively multimodal, but they serve different buyers. Gemini is Google's assistant with Workspace integration, a 1M-token context window on advanced tiers, and a $19.99 per month AI Pro plan. MiMo-V2.6 is Xiaomi's omnimodal foundation model with a free demo portal and pay-per-token API for production.",
      points: [
        "Pick Gemini for Google Workspace grounding and a consumer assistant",
        "Pick MiMo-V2.6 for omnimodal text, image, video, and audio input in one model",
        "Gemini: freemium from $19.99/month; MiMo-V2.6: free demo, pay-as-you-go API",
        "MiMo-V2.6 context window and parameters are undisclosed on its listing",
      ],
    },
  },
  "conductor-vs-zed": {
    title: "Conductor vs Zed: Agent Workspaces vs Rust Editor | Prother",
    description:
      "Conductor manages parallel AI coding sessions across isolated Git worktrees; Zed is a Rust editor with built-in AI agents. Compare both free plans and features.",
    quickAnswer: {
      heading: "Conductor vs Zed: the quick answer",
      lead:
        "These tools solve different layers of an AI coding workflow. Conductor is a desktop workspace manager that isolates repositories, branches, and agent sessions so you can run several coding agents at once. Zed is a high-performance Rust code editor with built-in AI assistance and multi-user collaboration.",
      points: [
        "Choose Conductor to run parallel agents in isolated Git worktrees with visual diff previews",
        "Choose Zed for a fast, open-source editor with GPU rendering and multiplayer",
        "Conductor: free tier with local workspace limits; Zed: free and open source",
      ],
    },
  },
  "manus-vs-openbot": {
    title: "Manus vs Openbot: General vs Open-Source AI Agent | Prother",
    description:
      "Manus is a hosted general-purpose agent with free trial credits and $20/mo plans; Openbot is a free, Apache-2.0 desktop agent for macOS, Windows, and Linux.",
    quickAnswer: {
      heading: "Manus vs Openbot: the quick answer",
      lead:
        "Both are autonomous agents that operate software, but they differ in scope and deployment. Manus is a hosted general-purpose agent that handles web research, spreadsheets, code, and multi-step workflows. Openbot is an open-source desktop agent that runs browser, terminal, file, and system tasks locally or with cloud models.",
      points: [
        "Manus: hosted agent for end-to-end digital tasks; free trial credits then $20/month plans",
        "Openbot: free Apache-2.0 desktop app for macOS, Windows, and Linux with bring-your-own-key models",
        "Pick Manus for hosted multi-step computer use; pick Openbot for local, extensible workflows",
      ],
    },
  },
  "emdash-vs-ghost-core": {
    title: "Emdash vs Ghost Core: App vs Local AI Hardware | Prother",
    description:
      "Emdash is a free, open-source desktop IDE for parallel coding agents; Ghost Core is a $3,499 personal AI computer running local models on dedicated silicon.",
    quickAnswer: {
      heading: "Emdash vs Ghost Core: the quick answer",
      lead:
        "They solve different problems. Emdash is a free, open-source desktop environment for running AI coding agents like Claude Code, Codex, and OpenCode in parallel across isolated Git worktrees. Ghost Core is a $3,499 personal AI computer built to run foundation models locally on dedicated hardware with no cloud subscription.",
      points: [
        "Choose Emdash for parallel AI coding on macOS, Windows, or Linux",
        "Choose Ghost Core for local inference on dedicated hardware with zero recurring token bills",
        "Emdash: free and open source; Ghost Core: $3,499 one-time purchase",
      ],
    },
  },
};

export const POST_OVERRIDES: Record<string, SeoOverride> = {
  "claude-haiku-5-5-benchmarks-and-pricing": {
    title: "Claude Haiku 5.5 Pricing: $0.10/$0.50 per 1M | Prother",
    description:
      "Claude Haiku 5.5 costs $0.10 input and $0.50 output per million tokens up to 100K, and $0.50/$2.50 above 100K. See benchmarks, effort levels, and cache pricing.",
    quickAnswer: {
      heading: "Claude Haiku 5.5 pricing at a glance",
      lead:
        "Claude Haiku 5.5 costs $0.10 per million input tokens and $0.50 per million output tokens for standard prompts up to 100K tokens. Above 100K tokens, the listing's rate rises to $0.50 input and $2.50 output per million tokens.",
      points: [
        "Cache reads $0.01 per million tokens; cache writes $0.125 per million tokens",
        "Available through the Anthropic API and Amazon Bedrock",
        "Benchmarks cited on the listing: 72.4% on OSWorld 2.1, 1620 Elo on GDPval-AA, and 46.4% on FrontierCode",
        "Effort levels from Low to Max; pricing checked October 2026 on the Prother listing",
      ],
    },
  },
};

export function toolSeoOverride(slug: string): SeoOverride | undefined {
  return TOOL_OVERRIDES[slug];
}

export function compareSeoOverride(slug: string): SeoOverride | undefined {
  return COMPARE_OVERRIDES[slug];
}

export function postSeoOverride(slug: string): SeoOverride | undefined {
  return POST_OVERRIDES[slug];
}

/**
 * Internal links added on other pages, with the target keyword as anchor text.
 * Keyed by source page so the source renders a "Related on Prother" block.
 */
const TOOL_RELATED: Record<string, RelatedLink[]> = {
  // Hedr AI
  langchain: [
    { href: "/tools/hedr", anchor: "Hedr AI", note: "Multi-agent swarm orchestration and workflow control plane" },
  ],
  "cue-agents": [
    { href: "/tools/hedr", anchor: "Hedr AI", note: "Multi-agent swarm orchestration and workflow control plane" },
  ],
  "hermes-agent": [
    { href: "/tools/hedr", anchor: "Hedr AI", note: "Multi-agent swarm orchestration and workflow control plane" },
  ],
  // Libraries.dev
  "react-vibe": [
    { href: "/tools/libraries-dev", anchor: "Libraries.dev", note: "MIT-licensed React motion libraries for AI agent interfaces" },
  ],
  copilotkit: [
    { href: "/tools/libraries-dev", anchor: "Libraries.dev", note: "Motion-first React UI libraries for AI agent products" },
  ],
  v0: [
    { href: "/tools/libraries-dev", anchor: "Libraries.dev", note: "Zero-dependency React motion effects for AI interfaces" },
  ],
  // Reason 1.0
  devin: [
    { href: "/tools/reason-1-0", anchor: "Reason 1.0", note: "Autonomous GitHub coding agent with evidence-backed pull requests" },
    { href: "/tools/xiryn", anchor: "Xiryn GitHub agent", note: "Open-source local AI agent running in an isolated Docker desktop" },
  ],
  aider: [
    { href: "/tools/reason-1-0", anchor: "Reason 1.0 GitHub agent", note: "Assign GitHub issues and receive reviewed pull requests with recordings and logs" },
  ],
  openchamber: [
    { href: "/tools/reason-1-0", anchor: "Reason 1.0", note: "Cloud coding agent for GitHub issues with sandboxed test runs" },
    { href: "/tools/xiryn", anchor: "Xiryn", note: "Free local AI agent in Docker with Telegram approvals and zero telemetry" },
  ],
  manus: [
    { href: "/tools/xiryn", anchor: "Xiryn", note: "Open-source local agent alternative running in Docker with your own API keys" },
    { href: "/compare/manus-vs-openbot", anchor: "Manus vs Openbot", note: "How the hosted agent compares with the open-source desktop agent" },
  ],
  openbot: [
    { href: "/compare/manus-vs-openbot", anchor: "Manus vs Openbot", note: "Hosted general-purpose agent compared with the open-source desktop agent" },
  ],
  // boat (agent VMs)
  prized: [
    { href: "/tools/boat", anchor: "boat", note: "Persistent Linux VMs for AI agents with Docker and disk-level forking" },
  ],
  celesto: [
    { href: "/tools/boat", anchor: "boat", note: "Persistent Ubuntu VMs for AI agents with root SSH and snapshot forking" },
  ],
  agent37: [
    { href: "/tools/boat", anchor: "boat", note: "Persistent Linux VMs for AI agents with flat monthly pricing" },
  ],
  browserbase: [
    { href: "/tools/boat", anchor: "boat", note: "Persistent Ubuntu VMs for AI agents that need a full Linux desktop" },
  ],
  // Gemini vs MiMo-V2.6
  gemini: [
    { href: "/compare/gemini-vs-mimo-v2-6", anchor: "Gemini vs MiMo-V2.6", note: "Compare Google's assistant with Xiaomi's omnimodal model" },
  ],
  "mimo-v2-6": [
    { href: "/compare/gemini-vs-mimo-v2-6", anchor: "Gemini vs MiMo-V2.6", note: "Compare Xiaomi's omnimodal model with Google Gemini" },
  ],
  // Conductor vs Zed
  conductor: [
    { href: "/compare/conductor-vs-zed", anchor: "Conductor vs Zed", note: "Parallel agent workspace manager compared with the Rust code editor" },
  ],
  zed: [
    { href: "/compare/conductor-vs-zed", anchor: "Conductor vs Zed", note: "How the Rust editor compares with a parallel AI agent workspace" },
  ],
  cursor: [
    { href: "/compare/conductor-vs-zed", anchor: "Conductor vs Zed", note: "Agent workspace orchestration compared with an AI code editor" },
  ],
  // Emdash vs Ghost Core
  emdash: [
    { href: "/compare/emdash-vs-ghost-core", anchor: "Emdash vs Ghost Core", note: "Parallel coding IDE compared with local AI hardware" },
  ],
  "ghost-core": [
    { href: "/compare/emdash-vs-ghost-core", anchor: "Emdash vs Ghost Core", note: "Local AI appliance compared with an open-source coding IDE" },
  ],
  // Liquid D1 (LFM D1)
  "laya-engine": [
    { href: "/tools/liquid-d1", anchor: "Liquid D1 (LFM D1)", note: "Liquid AI's non-autoregressive state-space model for edge decisions" },
  ],
  "glide-decision-model": [
    { href: "/tools/liquid-d1", anchor: "Liquid D1 (LFM D1)", note: "State-space decision model for real-time edge intelligence" },
  ],
  "deepseek-harness": [
    { href: "/tools/liquid-d1", anchor: "Liquid D1 (LFM D1)", note: "Liquid AI's non-autoregressive state-space model for edge decisions" },
    { href: "/compare/deepseek-harness-vs-lm-studio", anchor: "DeepSeek Harness vs LM Studio", note: "How the evaluation harness compares with LM Studio for local LLM workflows" },
  ],
  lfm3: [
    { href: "/tools/liquid-d1", anchor: "Liquid D1 (LFM D1)", note: "Liquid AI's decision model for real-time edge and robotics workloads" },
  ],
  // Maus Bot
  "open-webui": [
    { href: "/tools/maus-bot", anchor: "Maus Bot", note: "Open-source desktop workspace for local multi-agent teams and MCP servers" },
  ],
  lorca: [
    { href: "/tools/maus-bot", anchor: "Maus Bot", note: "Local multi-agent desktop chat with MCP support and zero telemetry" },
  ],
  "lm-studio": [
    { href: "/tools/maus-bot", anchor: "Maus Bot", note: "Open-source desktop chat for local models, MCP servers, and agent teams" },
    { href: "/compare/deepseek-harness-vs-lm-studio", anchor: "DeepSeek Harness vs LM Studio", note: "LM Studio for serving local models versus DeepSeek Harness for evaluation" },
  ],
  // MiniMax M3.1 Flash
  claude: [
    { href: "/tools/minimax-m3-1-flash", anchor: "MiniMax M3.1 Flash", note: "Low-latency multimodal model with OpenAI-compatible API endpoints" },
  ],
  deepseek: [
    { href: "/tools/minimax-m3-1-flash", anchor: "MiniMax M3.1 Flash", note: "Fast multimodal coding model with free trial credits" },
  ],
  "haiku-5-5": [
    { href: "/tools/minimax-m3-1-flash", anchor: "MiniMax M3.1 Flash", note: "Low-latency multimodal model for high-throughput coding agents" },
    { href: "/journal/claude-haiku-5-5-benchmarks-and-pricing", anchor: "Claude Haiku 5.5 pricing", note: "Full pricing tiers, cache rates, and benchmarks for Haiku 5.5" },
  ],
  "gpt-6-2-sol": [
    { href: "/tools/minimax-m3-1-flash", anchor: "MiniMax M3.1 Flash", note: "Low-latency multimodal model for high-throughput coding agents" },
  ],
  // DeepSeek Harness vs LM Studio
  ollama: [
    { href: "/compare/deepseek-harness-vs-lm-studio", anchor: "DeepSeek Harness vs LM Studio", note: "Compare local LLM serving with LM Studio against DeepSeek Harness evaluation" },
  ],
  // Claude Haiku 5.5 pricing
  "gpt-6-2-sol-vs-haiku-5-5": [
    { href: "/journal/claude-haiku-5-5-benchmarks-and-pricing", anchor: "Claude Haiku 5.5 pricing", note: "Pricing tiers, cache rates, and benchmarks for Claude Haiku 5.5" },
  ],
  "haiku-5-5-vs-muse-ember-1-1": [
    { href: "/journal/claude-haiku-5-5-benchmarks-and-pricing", anchor: "Claude Haiku 5.5 pricing", note: "Pricing tiers, cache rates, and benchmarks for Claude Haiku 5.5" },
  ],
};

const COMPARE_RELATED: Record<string, RelatedLink[]> = {
  "lm-studio-vs-ollama": [
    { href: "/compare/deepseek-harness-vs-lm-studio", anchor: "DeepSeek Harness vs LM Studio", note: "Which tool runs local models and which one benchmarks them" },
  ],
  "ollama-vs-vllm": [
    { href: "/compare/deepseek-harness-vs-lm-studio", anchor: "DeepSeek Harness vs LM Studio", note: "Local LLM serving compared with DeepSeek evaluation tooling" },
  ],
  "gpt-6-2-sol-vs-haiku-5-5": [
    { href: "/journal/claude-haiku-5-5-benchmarks-and-pricing", anchor: "Claude Haiku 5.5 pricing", note: "Full price tiers, cache rates, and benchmarks for Haiku 5.5" },
  ],
  "haiku-5-5-vs-muse-ember-1-1": [
    { href: "/journal/claude-haiku-5-5-benchmarks-and-pricing", anchor: "Claude Haiku 5.5 pricing", note: "Full price tiers, cache rates, and benchmarks for Haiku 5.5" },
  ],
};

const POST_RELATED: Record<string, RelatedLink[]> = {
  "state-of-ai-tooling-december-2026": [
    { href: "/tools/minimax-m3-1-flash", anchor: "MiniMax M3.1 Flash", note: "Low-latency multimodal model with OpenAI-compatible API endpoints" },
    { href: "/tools/maus-bot", anchor: "Maus Bot", note: "Open-source desktop workspace for local multi-agent teams and MCP servers" },
    { href: "/tools/reason-1-0", anchor: "Reason 1.0", note: "Autonomous GitHub coding agent with evidence-backed pull requests" },
    { href: "/tools/liquid-d1", anchor: "Liquid D1 (LFM D1)", note: "Liquid AI's decision model for real-time edge workloads" },
    { href: "/tools/hedr", anchor: "Hedr AI", note: "Multi-agent swarm orchestration and workflow control plane" },
    { href: "/tools/libraries-dev", anchor: "Libraries.dev", note: "MIT-licensed React motion libraries for AI agent interfaces" },
  ],
};

export function relatedLinksFor(kind: PageKind, slug: string): RelatedLink[] {
  if (kind === "tool") {
    const own = TOOL_RELATED[slug] ?? [];
    // A tool page that is itself linked from another registry entry should
    // not repeat a self-link; the related block only carries outgoing links.
    return own.filter((l) => l.href !== `/tools/${slug}`);
  }
  if (kind === "compare") return COMPARE_RELATED[slug] ?? [];
  return POST_RELATED[slug] ?? [];
}
