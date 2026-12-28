/**
 * Fill empty feature tables from already-verified Prother listing data.
 *
 * Scope: live tools whose features_json is empty in the snapshot. Every value
 * below is taken from that tool's own listing text (description,
 * long_description, pros/cons, pricing_note, tags) or from the dated pricing
 * check recorded on the listing. No value is invented; tools whose listings do
 * not support their category's feature axes are simply left out of this batch.
 *
 * - Validates every key against the tool's category feature axes.
 * - Emits db/fill-empty-features.sql for prod D1 (updates only while the row
 *   is still empty, so editorial data written later is never clobbered).
 * - Applies the same updates to the local db/static.db snapshot.
 *
 * Apply to prod with:
 *   bunx wrangler d1 execute prother --remote --file=db/fill-empty-features.sql
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

type FeatureMap = Record<string, Record<string, string>>;

// AI Models: Context Window, Parameters, Modality, Licensing, API Availability, Local Deployment
const AI_MODELS: FeatureMap = {
  "ai21-labs": {
    "Context Window": "256K context windows (Jamba family)",
    Parameters: "Undisclosed (hybrid Mamba-Transformer)",
    Modality: "Text",
    Licensing: "Proprietary (Jamba models; developer platform)",
    "API Availability": "AI21 Studio API",
    "Local Deployment": "Private cloud options (enterprise)",
  },
  "baichuan-ai": {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed (Baichuan 2 open weights; Baichuan 4 proprietary)",
    Modality: "Text; bilingual Chinese-English",
    Licensing: "Mixed: open weights (Baichuan 2) and proprietary (Baichuan 4)",
    "API Availability": "Baichuan Platform cloud API",
    "Local Deployment": "Open weights downloadable for Baichuan 2 models",
  },
  cohere: {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed",
    Modality: "Text; embeddings and reranking",
    Licensing: "Proprietary (free trial API; enterprise deployments)",
    "API Availability": "Cohere API (AWS, Azure, OCI)",
    "Local Deployment": "Private enterprise VPC deployments",
  },
  "deepseek-v3": {
    "Context Window": "128k tokens",
    Parameters: "671B total (37B active MoE)",
    Modality: "Text",
    Licensing: "Open weights (permissive model license)",
    "API Availability": "DeepSeek official API; hosted providers",
    "Local Deployment": "Yes (open weights; multi-GPU)",
  },
  flint: {
    "Context Window": "Undisclosed",
    Parameters: "40B total (2.5B active MoE)",
    Modality: "Text (coding and terminal tool use)",
    Licensing: "Apache 2.0 (open weights)",
    "API Availability": "No hosted API listed (weights on Hugging Face)",
    "Local Deployment": "Yes (consumer Apple Silicon and RTX; about 24GB VRAM)",
  },
  "gpt-6-1-sol": {
    "Context Window": "1.05 million tokens",
    Parameters: "Undisclosed",
    Modality: "Text",
    Licensing: "Proprietary (API)",
    "API Availability": "OpenAI API",
    "Local Deployment": "No",
  },
  "gpt-6-astra": {
    "Context Window": "Surpassing 1 million tokens",
    Parameters: "Undisclosed",
    Modality: "Text and computer use",
    Licensing: "Proprietary (API; ChatGPT Pro/Team)",
    "API Availability": "OpenAI API, ChatGPT Pro/Team",
    "Local Deployment": "No",
  },
  kolibri: {
    "Context Window": "Undisclosed",
    Parameters: "78B total (sparse MoE)",
    Modality: "Text; multilingual",
    Licensing: "Apache 2.0 (open weights)",
    "API Availability": "Aleph Alpha enterprise cloud",
    "Local Deployment": "Yes (on-prem, multi-GPU)",
  },
  "mimo-v2-6": {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed",
    Modality: "Omnimodal: text, image, video, audio",
    Licensing: "Proprietary (free demo; pay-per-token API)",
    "API Availability": "Xiaomi MiMo API",
    "Local Deployment": "Edge devices and cloud inference listed; weights not stated",
  },
  "mistral-ai": {
    "Context Window": "Undisclosed",
    Parameters: "Varies by model (open-weight models and Mistral Large)",
    Modality: "Text and multimodal (Pixtral)",
    Licensing: "Mixed: open weights (Mistral 7B, Mixtral) and proprietary (Mistral Large)",
    "API Availability": "Mistral cloud APIs; Le Chat",
    "Local Deployment": "Yes (open-weight models, self-hosted)",
  },
  "moonshot-ai": {
    "Context Window": "Up to 2 million characters (Kimi)",
    Parameters: "Undisclosed",
    Modality: "Text; long-context document reasoning",
    Licensing: "Proprietary",
    "API Availability": "Moonshot Open Platform API",
    "Local Deployment": "No",
  },
  "muse-glimmer": {
    "Context Window": "Undisclosed",
    Parameters: "30B (causal multimodal)",
    Modality: "Text and image (vision); tool calling",
    Licensing: "Apache 2.0 (open weights)",
    "API Availability": "No hosted API listed (open weights)",
    "Local Deployment": "Yes (4-bit quantization on 16GB consumer hardware)",
  },
  "naive-n0-5-flash": {
    "Context Window": "1M tokens",
    Parameters: "309B total (MoE)",
    Modality: "Text",
    Licensing: "Open weights; hosted API",
    "API Availability": "Naive AI managed cloud platform",
    "Local Deployment": "Yes (weights on Hugging Face; multi-GPU)",
  },
  "qwen-2-5-72b": {
    "Context Window": "128k tokens",
    Parameters: "72B",
    Modality: "Text; multilingual",
    Licensing: "Apache 2.0 (open weights)",
    "API Availability": "Managed API providers",
    "Local Deployment": "Yes (multi-GPU, vLLM)",
  },
  "qwen-3-8": {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed (compact, on-device)",
    Modality: "Text; multilingual",
    Licensing: "Permissive open-source license (open weights)",
    "API Availability": "Weights on Hugging Face; local runtimes",
    "Local Deployment": "Yes (Ollama, llama.cpp, laptops and edge hardware)",
  },
  "step-5": {
    "Context Window": "1M tokens (up to 64K generation)",
    Parameters: "600B total (about 27B active MoE)",
    Modality: "Multimodal (text, vision, tool use)",
    Licensing: "Proprietary (API only)",
    "API Availability": "StepFun API",
    "Local Deployment": "No",
  },
  "zhipu-ai": {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed (GLM-4 family; CogVideoX video)",
    Modality: "Text, code, vision, video",
    Licensing: "Mixed: open weights for research and proprietary APIs",
    "API Availability": "Zhipu GLM-4 and CogVideo APIs",
    "Local Deployment": "Open weights available for research",
  },
};

// Generative Content: Image output, Video output, Audio output, Commercial license, Style control, Free tier
const GENERATIVE: FeatureMap = {
  "black-forest-labs": {
    "Image output": "Yes (FLUX.1 text-to-image: Schnell, Dev, Pro, Ultra)",
    "Video output": "No",
    "Audio output": "No",
    "Commercial license": "Schnell Apache 2.0; Dev non-commercial; Pro via cloud API",
    "Style control": "Prompt fidelity and typography focus; open weights fine-tunable",
    "Free tier": "Open weights (Schnell, Dev) and pay-per-image API from $0.03",
  },
  "bria-ai": {
    "Image output": "Yes (text-to-image, background generation, composition, edits)",
    "Video output": "No",
    "Audio output": "No",
    "Commercial license": "Yes: licensed training data with legal indemnification",
    "Style control": "Curated enterprise styles; custom models via sales",
    "Free tier": "Free developer tier for experimentation",
  },
  civitai: {
    "Image output": "Yes (on-site cloud generation plus community models, LoRAs, ControlNets)",
    "Commercial license": "Varies by community model license",
    "Style control": "LoRA fine-tuning, control nets, prompt recipes",
    "Free tier": "Yes: free model downloads and community sharing; memberships from $5/month",
  },
  clipdrop: {
    "Image output": "Yes (cleanup, upscaling, background removal, relighting, text-to-image)",
    "Video output": "No",
    "Audio output": "No",
    "Style control": "Localized edits: inpainting, relighting, upscaling",
    "Free tier": "Free basic tier with watermark and resolution limits",
  },
  comfyui: {
    "Image output": "Yes (node-graph pipeline for Stable Diffusion, SDXL, Flux)",
    "Video output": "Yes (image and video synthesis pipelines)",
    "Audio output": "No",
    "Commercial license": "GPL-3.0 open source",
    "Style control": "Full node-graph control: ControlNets, IP-Adapter, samplers",
    "Free tier": "Yes: free open source",
  },
  "fish-audio": {
    "Image output": "No",
    "Video output": "No",
    "Audio output": "Yes: zero-shot voice cloning and expressive speech synthesis",
    "Style control": "Zero-shot voice cloning from 10 to 15 seconds of reference audio",
    "Free tier": "Yes: free monthly credits; top-ups from $5",
  },
  "google-flow": {
    "Image output": "Yes (Imagen 3 image generation)",
    "Video output": "Yes (Veo video generation)",
    "Style control": "Node-based canvas chaining Gemini, Imagen, and Veo",
    "Free tier": "Yes: free generation credits in Google AI Labs",
  },
  "google-flow-music": {
    "Image output": "No",
    "Video output": "No",
    "Audio output": "Yes (music, sound effects, stem export)",
    "Commercial license": "Royalty-free tracks; full commercial licensing via subscription",
    "Style control": "Tempo, key, instrumentation control; stem separation",
    "Free tier": "Yes: free trial credits",
  },
  "hailuo-ai": {
    "Image output": "No (text and image to video)",
    "Video output": "Yes: cinematic 1080p clips from text and images",
    "Audio output": "No",
    "Style control": "Cinematic camera and physics prompts",
    "Free tier": "Yes: free daily credits; Pro from $9.99/month",
  },
  hedra: {
    "Image output": "No",
    "Video output": "Yes: talking avatars and character performances",
    "Audio output": "No (uses input audio or synthesized speech)",
    "Style control": "Syllable-accurate lip sync and emotional expressions (Character-1)",
    "Free tier": "Yes: free daily creation limits",
  },
  ideogram: {
    "Image output": "Yes: text rendering, posters, logos, illustrations",
    "Video output": "No",
    "Audio output": "No",
    "Style control": "Typography accuracy and Magic Prompt",
    "Free tier": "Yes: daily slow generation credits (public feed)",
  },
  "kling-ai": {
    "Image output": "No",
    "Video output": "Yes: up to 2-minute 1080p 30fps clips",
    "Audio output": "No",
    "Style control": "Motion brush, camera paths, character consistency",
    "Free tier": "Yes: free daily credits; Standard from $10/month",
  },
  "krea-ai": {
    "Image output": "Yes: real-time canvas, upscaling, enhancement, style training",
    "Video output": "Yes: AI video synthesis",
    "Audio output": "No",
    "Style control": "Real-time canvas and style model training",
    "Free tier": "Yes: free tier with daily generation credits",
  },
  "mai-voice-2-1": {
    "Image output": "No",
    "Video output": "No",
    "Audio output": "Yes: neural TTS with emotion control and zero-shot voice cloning",
    "Style control": "Emotion, cadence control, zero-shot voice cloning",
    "Free tier": "Yes: free tier via Azure AI Speech",
  },
  "mai-voice-2-flash": {
    "Image output": "No",
    "Video output": "No",
    "Audio output": "Yes: low-latency TTS under 80ms to first audio",
    "Style control": "Low-latency streaming voice for real-time agents",
    "Free tier": "Yes: free tier credits on Azure AI Speech",
  },
  pika: {
    "Image output": "No (uses images as input)",
    "Video output": "Yes: text and image to video with Pikaffects and inpainting",
    "Audio output": "Yes: integrated sound effects",
    "Style control": "Pikaffects, motion brush, camera pans",
    "Free tier": "Yes: initial credits with watermark",
  },
  recraft: {
    "Image output": "Yes: vector SVG, icons, illustrations, 3D icons",
    "Video output": "No",
    "Audio output": "No",
    "Commercial license": "Paid plans (from $20/month) include commercial rights",
    "Style control": "Palette locking, brand style consistency, editable vector output",
    "Free tier": "Yes: free daily credits for personal use",
  },
  "seedance-2-5": {
    "Image output": "No (uses reference images as inputs)",
    "Video output": "Yes: 4K video with native dialogue",
    "Audio output": "Yes: synchronized dialogue, sound effects, acoustic synthesis",
    "Style control": "Up to 50 reference inputs; storyboard and camera control",
    "Free tier": "Yes: free community generations",
  },
  "seedream-5-flash": {
    "Image output": "Yes: 1024x1024 photos, UI illustrations, graphics in under 200ms",
    "Video output": "No",
    "Audio output": "No",
    "Style control": "Prompt adherence and typography accuracy",
    "Free tier": "Yes: free daily image credits",
  },
  udio: {
    "Image output": "No",
    "Video output": "No",
    "Audio output": "Yes: full songs with vocals and instrumentals",
    "Commercial license": "Commercial usage on Standard ($10/month) and above",
    "Style control": "Extend, inpaint, stem separation, genre and lyric prompts",
    "Free tier": "Yes: free monthly creation credits",
  },
  "vectorizer-ai": {
    "Image output": "Yes: converts raster images to SVG vectors",
    "Video output": "No",
    "Audio output": "No",
    "Style control": "Deep-learning Bezier curve and color-layer vectorization",
    "Free tier": "Free web previews; exports require subscription credits",
  },
  wajo: {
    "Image output": "No",
    "Video output": "Yes: short-form social videos with captions and visuals",
    "Audio output": "Yes: AI voiceovers",
    "Commercial license": "Commercial export via paid creator subscriptions",
    "Style control": "Script-to-video with auto captions and social aspect ratios",
    "Free tier": "Yes: free trial credits (free outputs carry watermark)",
  },
};

// Developer Frameworks: SDKs, Local inference, Model hub, GPU scaling, License, Free tier
const DEV_PLATFORMS: FeatureMap = {
  "lm-studio": {
    SDKs: "OpenAI-compatible local REST server",
    "Local inference": "Yes (GGUF models on Apple Silicon, NVIDIA CUDA, AMD ROCm)",
    "Model hub": "GGUF models from Hugging Face",
    "GPU scaling": "Local GPU acceleration only",
    License: "Proprietary app; business license for commercial use",
    "Free tier": "Yes: free for personal use",
  },
  "claude-opus-5-5": {
    SDKs: "Anthropic API",
    "Local inference": "No",
    "Model hub": "Claude models",
    "GPU scaling": "No",
    License: "Proprietary (Anthropic API, Claude Pro and Team plans)",
    "Free tier": "No: paid API; Claude Pro $20/mo or Team plans",
  },
  "claude-code": {
    SDKs: "Terminal CLI",
    "Local inference": "No (runs on Claude API or subscription)",
    "Model hub": "Claude models",
    "GPU scaling": "No",
    License: "Proprietary CLI",
    "Free tier": "Free CLI tool; usage billed at API rates or Claude subscription",
  },
  aider: {
    SDKs: "CLI (terminal)",
    "Local inference": "Via local model endpoints (BYOK)",
    "Model hub": "Multi-provider: Claude 3.5 Sonnet, OpenAI, local models",
    "GPU scaling": "Local compute for local models",
    License: "MIT open source",
    "Free tier": "Yes: free open source (BYOK)",
  },
  cline: {
    SDKs: "VS Code extension",
    "Local inference": "Yes, via Ollama",
    "Model hub": "OpenRouter, Anthropic, OpenAI, local Ollama",
    "GPU scaling": "No",
    License: "Open source",
    "Free tier": "Yes: free open source (BYOK)",
  },
  continue: {
    SDKs: "VS Code and JetBrains extensions",
    "Local inference": "Yes, via Ollama or LM Studio",
    "Model hub": "Local weights and commercial APIs",
    "GPU scaling": "Local GPU for local models",
    License: "Apache 2.0",
    "Free tier": "Yes: free open source",
  },
  "roo-code": {
    SDKs: "VS Code extension",
    "Local inference": "Yes, via Ollama and LM Studio",
    "Model hub": "Multi-provider LLM routing (BYOK)",
    "GPU scaling": "No",
    License: "Apache 2.0",
    "Free tier": "Yes: free open source",
  },
  opencode: {
    SDKs: "Terminal and editor-native CLI",
    "Local inference": "Via local model endpoints",
    "Model hub": "OpenAI, Anthropic, DeepSeek, OpenAI-compatible local endpoints",
    "GPU scaling": "Local GPU for local models",
    License: "MIT",
    "Free tier": "Yes: free open source",
  },
  openhands: {
    SDKs: "Docker runtime; optional All-Hands Cloud sandbox",
    "Local inference": "Yes, via local models",
    "Model hub": "Major commercial and local models",
    "GPU scaling": "Self-hosted compute; optional cloud sandbox",
    License: "MIT",
    "Free tier": "Yes: free open source",
  },
  devin: {
    SDKs: "Cloud sandbox with shell, editor, browser",
    "Local inference": "No (cloud sandbox)",
    "Model hub": "Proprietary Cognition agent",
    "GPU scaling": "No (managed service)",
    License: "Proprietary",
    "Free tier": "No: paid from $500/month",
  },
  replit: {
    SDKs: "Browser IDE with Replit Agent",
    "Local inference": "No (cloud container)",
    "Model hub": "Built-in Replit Agent models",
    "GPU scaling": "No (cloud containers)",
    License: "Proprietary platform",
    "Free tier": "Free starter workspace; Core $20/month",
  },
  qoder: {
    SDKs: "VS Code and JetBrains extensions",
    "Local inference": "No",
    "Model hub": "Leading frontier models",
    "GPU scaling": "No",
    License: "Proprietary",
    "Free tier": "Yes: free tier with inline completions; Pro $20/month",
  },
  "bolt-new": {
    SDKs: "Browser WebContainers (Node.js runtime)",
    "Local inference": "No (browser runtime)",
    "Model hub": "Multiple LLMs; Pro unlocks advanced model selection",
    "GPU scaling": "No",
    License: "Proprietary",
    "Free tier": "Yes: free daily tokens",
  },
  litellm: {
    SDKs: "Python library and OpenAI-compatible proxy",
    "Local inference": "Yes, routes to self-hosted Ollama endpoints",
    "Model hub": "100+ providers (OpenAI, Anthropic, Vertex, Bedrock, Ollama)",
    "GPU scaling": "No (gateway layer)",
    License: "Open source core; enterprise proxy features licensed",
    "Free tier": "Yes: free open source core",
  },
  openrouter: {
    SDKs: "OpenAI-compatible API gateway",
    "Local inference": "No (hosted gateway)",
    "Model hub": "Hundreds of language and vision models, including free ones",
    "GPU scaling": "No",
    License: "Proprietary service",
    "Free tier": "Yes: pay as you go with free models available",
  },
  langfuse: {
    SDKs: "Python and TypeScript SDKs",
    "Local inference": "No (observability layer)",
    "Model hub": "Observability across LLM providers",
    "GPU scaling": "No",
    License: "MIT open source; managed Cloud",
    "Free tier": "Yes: self-hosted free; Cloud 50k free traces/month",
  },
  weaviate: {
    SDKs: "GraphQL and gRPC APIs",
    "Local inference": "Yes: integrated ML vectorization modules",
    "Model hub": "Native embedding module ecosystem",
    "GPU scaling": "No (self-hosted RAM for HNSW)",
    License: "BSD-3-Clause",
    "Free tier": "Yes: open source; Serverless Weaviate Cloud",
  },
  vllm: {
    SDKs: "OpenAI-compatible HTTP server",
    "Local inference": "Yes (GPU serving with PagedAttention)",
    "Model hub": "Open-weight models (AWQ and compatible)",
    "GPU scaling": "Yes: multi-node distributed serving on CUDA GPUs",
    License: "Apache 2.0",
    "Free tier": "Yes: free open source (you provide compute)",
  },
  dify: {
    SDKs: "REST API for every app",
    "Local inference": "No (orchestration layer; self-hostable stack)",
    "Model hub": "Multi-model apps, RAG pipelines, agent workflows",
    "GPU scaling": "No",
    License: "Apache 2.0 (open source); managed Cloud",
    "Free tier": "Yes: free open source; cloud free sandbox",
  },
  fastgpt: {
    SDKs: "REST APIs and web embeds",
    "Local inference": "No (RAG platform; self-hostable)",
    "Model hub": "LLM-orchestrated RAG pipelines",
    "GPU scaling": "No",
    License: "Open source community edition; hosted enterprise SaaS",
    "Free tier": "Yes: free self-hosted community edition",
  },
  metagpt: {
    SDKs: "Python framework",
    "Local inference": "Not stated (BYO LLM API keys)",
    "Model hub": "BYOK LLM providers",
    "GPU scaling": "No",
    License: "MIT",
    "Free tier": "Yes: free open source",
  },
  phidata: {
    SDKs: "Python library",
    "Local inference": "Not stated (model-agnostic Python API)",
    "Model hub": "Model-agnostic; PostgreSQL/PgVector storage",
    "GPU scaling": "No",
    License: "Open source Python library",
    "Free tier": "Yes: free open source; optional paid cloud",
  },
  "pydantic-ai": {
    SDKs: "Python framework (3.10+)",
    "Local inference": "Yes: supports local open weights via Ollama",
    "Model hub": "OpenAI, Anthropic, Gemini, Ollama",
    "GPU scaling": "No",
    License: "MIT",
    "Free tier": "Yes: free open source",
  },
  langgraph: {
    SDKs: "Python (LangChain ecosystem)",
    "Model hub": "LangChain ecosystem tools and integrations",
    License: "Open source (MIT)",
    "Free tier": "Yes: free open source; LangGraph Cloud via LangSmith",
  },
  "digitalocean-agents": {
    SDKs: "Configuration files and Git-connected pipelines",
    "Local inference": "No (managed cloud hosting)",
    "GPU scaling": "Yes: managed compute on Droplet and App Platform tiers",
    License: "Proprietary managed service",
    "Free tier": "No: paid, from about $12 per month",
  },
};

// Automation: Integrations, AI steps, Human checkpoints, Scheduling, Self-host, Free tier
const AUTOMATION: FeatureMap = {
  crewai: {
    Integrations: "Role-based agent toolkits",
    "AI steps": "Yes: role-play multi-agent crews",
    "Human checkpoints": "Yes: human-in-the-loop validation",
    "Self-host": "Yes: open-source Python framework",
    "Free tier": "Yes: free open source; optional CrewAI Enterprise/Cloud",
  },
  manus: {
    Integrations: "Browser sandboxes, terminal environments, API integrations",
    "AI steps": "Yes: autonomous task decomposition and execution",
    "Self-host": "Enterprise air-gapped deployments only",
    "Free tier": "Yes: initial free evaluation credits",
  },
  browserbase: {
    Integrations: "Residential proxies, captcha solving, SDKs",
    "AI steps": "Browser automation primitives for AI agents",
    "Human checkpoints": "Live web inspector, console telemetry, session replays",
    "Self-host": "No (managed cloud)",
    "Free tier": "Yes: free Developer plan, 1 hour runtime per month",
  },
  "trigger-dev": {
    Integrations: "TypeScript SDKs, webhooks, step-level live dashboard",
    "AI steps": "Yes: long-running AI workflows and background jobs",
    "Human checkpoints": "Yes: pauses for webhooks or human approval",
    Scheduling: "Yes: durable hours-long runs with retries",
    "Self-host": "Yes: open-source core under Apache 2.0",
    "Free tier": "Yes: free tier with 50k run seconds",
  },
  "hermes-agent": {
    Integrations: "Tool calling and structured JSON output",
    "AI steps": "Yes: multi-step reasoning agent environment",
    "Self-host": "Yes: open source; runs locally or on cloud GPUs",
    "Free tier": "Yes: free open source",
  },
  openclaw: {
    Integrations: "Headless browser control, stealth headers, proxy management",
    "AI steps": "Yes: declarative agent scripting for web workflows",
    "Self-host": "Yes: open source, Docker self-hosted",
    "Free tier": "Yes: free open source",
  },
  openbot: {
    Integrations: "Desktop, browser, CLI, and file control with plugin skills",
    "AI steps": "Yes: autonomous desktop tasks with vision-language models",
    "Self-host": "Yes: open source; runs locally with BYOK",
    "Free tier": "Yes: free open source",
  },
  coze: {
    Integrations: "Plugin catalog (Google, YouTube, GitHub, Twitter); Discord, Telegram, and web embeds",
    "AI steps": "Yes: multi-agent workflows and plugins",
    "Self-host": "Limited: enterprise self-hosting options",
    "Free tier": "Yes: free tier for basic bot creation and plugin runs",
  },
};

// Data Analytics: SQL support, Dashboards, Forecasting, Natural-language query, Data sources, Free tier
const DATA_ANALYTICS: FeatureMap = {
  duckdb: {
    "SQL support": "Yes: in-process analytical SQL (OLAP)",
    Dashboards: "No (analytical database engine)",
    Forecasting: "No",
    "Natural-language query": "No",
    "Data sources": "Parquet, Apache Arrow, Pandas, Polars",
    "Free tier": "Yes: free open source",
  },
  evidence: {
    "SQL support": "Yes: SQL and Markdown reports",
    Dashboards: "Yes: interactive data apps and reports",
    "Data sources": "Your data warehouse via SQL; DuckDB-Wasm client-side",
    "Free tier": "Yes: free open source",
  },
  "microsoft-clarity": {
    "SQL support": "No",
    Dashboards: "Yes: behavioral analytics, heatmaps, session replay",
    Forecasting: "No",
    "Natural-language query": "No",
    "Data sources": "Website and app session data",
    "Free tier": "Yes: free",
  },
};

const FEATURES: FeatureMap = {
  ...AI_MODELS,
  ...GENERATIVE,
  ...DEV_PLATFORMS,
  ...AUTOMATION,
  ...DATA_ANALYTICS,
};

const db = new Database(path.join(process.cwd(), "db", "static.db"));
db.pragma("journal_mode = WAL");

function sqlStr(v: string): string {
  return "'" + v.replace(/'/g, "''") + "'";
}

const statements: string[] = [];
const skipped: { slug: string; reason: string }[] = [];
let applied = 0;

for (const [slug, features] of Object.entries(FEATURES)) {
  const row = db
    .prepare(
      `SELECT t.slug, t.features_json, c.features_json AS cat_features
         FROM tools t JOIN categories c ON c.id = t.category_id
        WHERE t.slug = ? AND t.status = 'live'`,
    )
    .get(slug) as
    | { slug: string; features_json: string | null; cat_features: string | null }
    | undefined;
  if (!row) {
    skipped.push({ slug, reason: "not a live tool in snapshot" });
    continue;
  }
  const axes: string[] = JSON.parse(row.cat_features || "[]");
  const badKeys = Object.keys(features).filter((k) => !axes.includes(k));
  if (badKeys.length > 0) {
    throw new Error(`${slug}: keys not in category axes: ${badKeys.join(", ")}`);
  }
  for (const [k, v] of Object.entries(features)) {
    if (/[\u2014\u2013]/.test(v) || /[\u2014\u2013]/.test(k)) {
      throw new Error(`${slug}: banned dash in "${k}": ${v}`);
    }
    if (!v.trim()) throw new Error(`${slug}: empty value for ${k}`);
  }
  const existing = (row.features_json || "").trim();
  if (existing !== "" && existing !== "{}" && existing !== "[]" && existing !== "null") {
    skipped.push({ slug, reason: "already has features_json" });
    continue;
  }
  const json = JSON.stringify(features);
  statements.push(
    `UPDATE tools SET features_json = ${sqlStr(json)} WHERE slug = '${slug}' AND status = 'live' AND (features_json IS NULL OR TRIM(features_json) IN ('', '{}', '[]', 'null'));`,
  );
  db.prepare(
    `UPDATE tools SET features_json = ? WHERE slug = ? AND status = 'live' AND (features_json IS NULL OR TRIM(features_json) IN ('', '{}', '[]', 'null'))`,
  ).run(json, slug);
  applied++;
}

db.close();

const sql = [
  "-- Fill empty feature tables from already-verified Prother listing data (batch 1)",
  `-- generated ${new Date().toISOString()}; updates only rows whose features_json is still empty`,
  ...statements,
  "",
].join("\n");
writeFileSync(path.join(process.cwd(), "db", "fill-empty-features.sql"), sql, "utf8");

console.log(`curated=${Object.keys(FEATURES).length} applied=${applied} skipped=${skipped.length}`);
for (const s of skipped) console.log(`  skip ${s.slug}: ${s.reason}`);
console.log("wrote db/fill-empty-features.sql");
