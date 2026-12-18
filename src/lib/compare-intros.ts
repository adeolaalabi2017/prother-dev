/**
 * Editorial intro copy for the /compare/[category] landings (SEO deepening,
 * Dec 2026). Each entry is category-specific prose grounded in the real
 * directory data (category helper text and the tools actually listed); no
 * invented numbers, no shared templated text across categories.
 *
 * AGENTS.md typography: zero em-dashes or en-dashes in any string below.
 */

export type CompareIntro = {
  /** 2-3 sentences under the H1, before the matrix. */
  intro: string[];
  /** What actually differs between tools in this category. */
  axes: { label: string; body: string }[];
};

export const COMPARE_INTROS: Record<string, CompareIntro> = {
  automation: {
    intro: [
      "Automation tools differ less on what they can do (all of them connect apps and run multi-step workflows) and more on who they assume is building: a non-technical operator, a developer who wants code-first control, or an agent platform that improvises the steps itself. n8n and Make sit at the visual end with node canvases; CrewAI and Claude Duet treat the workflow as a script the AI executes; Trigger.dev and Browserbase are developer plumbing for the parts the visual tools handle badly.",
      "The comparison below preselects the two highest-ranked live tools in the category, but you can pick any 2 to 4 from the tray. Every value comes from the tool's verified listing: pricing checked against the provider, feature claims tied to the listing record, and no paid placement anywhere in the table.",
    ],
    axes: [
      {
        label: "Who builds the workflow",
        body: "Visual canvases (n8n, Make) favor operators who think in flowcharts. Code-first frameworks (CrewAI, Trigger.dev) favor developers who want the workflow in version control. Agent platforms improvise steps at runtime, which is powerful and harder to audit.",
      },
      {
        label: "Hosting and data path",
        body: "Self-hosted options (n8n) keep task data inside your infrastructure. Hosted platforms run your workflows on their infrastructure, which is faster to start and a compliance question for anything sensitive.",
      },
      {
        label: "Pricing shape",
        body: "Open-source options charge nothing for the software and everything for the hosting you choose. Hosted tools typically bill per task executions or operations, so a chatty high-volume workflow can cost more than it looks at the demo stage.",
      },
      {
        label: "Where AI fits",
        body: "Some tools embed an AI step inside a deterministic workflow; agent-first tools make the AI the workflow. The right choice depends on whether wrong-but-confident steps are acceptable in your process.",
      },
    ],
  },
  "ai-models": {
    intro: [
      "Model pages in this category compare foundation models and multimodal architectures on what actually changes your bill and your latency: context window, pricing per million tokens, and whether the strength is reasoning, code, or image work. The December 2026 cohort here includes Nano Banana 3 and the GPT-6.2 and GPT-6.3 Astra variants, each with its own positioning between reasoning depth and media generation.",
      "Pick two models in the tray to compare directly. Every spec in the table is tied to the model's verified listing rather than a vendor's marketing page, and the VS links below jump straight to head-to-head pages for the pairs people compare most.",
    ],
    axes: [
      {
        label: "Capability focus",
        body: "Reasoning-first models trade speed and price for deeper multi-step work. Image and video models price per output and differ wildly on edit versus generate workflows.",
      },
      {
        label: "Pricing granularity",
        body: "Per-million-token pricing hides real differences: input versus output rates, caching discounts, and tiered context pricing. Two models with the same headline price can differ by an order of magnitude in production.",
      },
      {
        label: "Deployment path",
        body: "API-only models are fastest to adopt. Open-weights entries can be self-hosted, which changes both the cost curve and the data story.",
      },
    ],
  },
  "conversational-ai": {
    intro: [
      "Assistants in this category split along one main seam: general chat products versus answer engines versus self-hosted interfaces. ChatGPT and Claude are full products with ecosystems; DeepSeek sells frontier capability at commodity prices; Open WebUI is the interface you run yourself against any backend.",
      "Select two tools in the tray for the full matrix. Pricing, API availability, and feature claims all come from each tool's verified listing, and the table holds no paid placement.",
    ],
    axes: [
      {
        label: "Product breadth",
        body: "Voice, file uploads, image generation, and custom assistants separate full products from focused chat front ends. Decide which of those you actually use before comparing prices.",
      },
      {
        label: "Sources and grounding",
        body: "Answer engines cite sources per claim; general assistants browse when asked but do not default to citations. For research you must verify, that difference decides the choice on its own.",
      },
      {
        label: "Self-hosting",
        body: "Open-source options put the conversation and the logs on your infrastructure, trading polish for control over data retention.",
      },
    ],
  },
  "generative-content": {
    intro: [
      "Image, video, and audio generators differ less on raw quality than on workflow: what you can edit after generation, what the pricing model does to iteration speed, and whether the tool fits a pipeline or a one-off creative session. Clipdrop, Black Forest Labs, Hailuo, Civitai, Udio, and Pika each own a different slice of that space.",
      "Pick two in the tray for the full side-by-side. Every pricing string and feature claim comes from the verified listing; nothing in the table is sponsored.",
    ],
    axes: [
      {
        label: "Output type and pipeline fit",
        body: "Image tools differ on editing and inpainting; video tools on length, motion control, and start/end frame handling; audio tools on voice versus music. Compare within your medium, not across it.",
      },
      {
        label: "Iteration economics",
        body: "Credit and per-output pricing punish exploration. Tools with generation included in a subscription change how many variations you can afford to try.",
      },
      {
        label: "Licensing of outputs",
        body: "Commercial use rights and model-training policies vary by provider. Check the listing's licensing notes before building a business on a tool.",
      },
    ],
  },
  "nlp-text": {
    intro: [
      "Text utilities here are deliberately narrow: speech and transcription (AssemblyAI, Kokoro), document parsing (Docling), translation and grammar (DeepL, Grammarly), and writing utilities (Pen, Whistle). Narrow is the point: these tools beat general assistants at one job each.",
      "Choose two in the tray for the matrix. All pricing and feature values come from verified listings, and the VS pages below cover the pairs people compare most.",
    ],
    axes: [
      {
        label: "Single-job depth",
        body: "Translation accuracy, transcription word-error rates, and parsing fidelity are the real comparisons. A general chat assistant is the wrong baseline for any of them.",
      },
      {
        label: "API versus app",
        body: "Developer-facing tools ship SDKs and per-use pricing; consumer tools ship apps and subscriptions. Decide whether you are integrating or using before comparing.",
      },
      {
        label: "Data sensitivity",
        body: "Transcription and document parsing often carry confidential text, so self-hosted and open-source options matter more here than in most categories.",
      },
    ],
  },
  "computer-vision": {
    intro: [
      "Vision tools split by altitude: managed perception APIs (Amazon Rekognition, Google Cloud Vision) that classify and detect out of the box, platform plays (Clarifai, Viso Suite, Roboflow) that let you train and deploy your own models, and open-source research tooling (SAM 2, Supervision, Label Studio) for building the pipeline yourself.",
      "The matrix preselects the top two live tools; swap in any others from the tray. Feature and pricing values are tied to verified listings, and the Rekognition versus Cloud Vision and Clarifai versus Cloud Vision pages cover the two most-searched matchups.",
    ],
    axes: [
      {
        label: "Buy versus build",
        body: "Managed APIs solve common detection and classification in an afternoon. Training platforms make sense once your use case is specific enough that generic labels stop covering it.",
      },
      {
        label: "Per-call economics",
        body: "API pricing is per image or per minute of video, which scales linearly with traffic. Self-hosted open-source tooling front-loads engineering instead.",
      },
      {
        label: "Labeling and data ops",
        body: "Label Studio and Roboflow own the dataset half of the problem. If your bottleneck is annotation, compare those directly before touching inference.",
      },
    ],
  },
  "data-analytics": {
    intro: [
      "This category spans local analytical engines (DuckDB), BI and dashboards (Evidence, Superset), experiment and model tracking (Weights & Biases), product analytics (Microsoft Clarity), and knowledge-layer frameworks (LlamaIndex). They are not interchangeable, so compare tools that solve your actual stage of the pipeline.",
      "Pick two in the tray for the full matrix; pricing and capabilities come from each tool's verified listing with no paid placement.",
    ],
    axes: [
      {
        label: "Stage of the pipeline",
        body: "Ingestion and querying, visualization, and model evaluation are different jobs. A DuckDB versus Clarity comparison answers nothing; compare within the stage you are buying for.",
      },
      {
        label: "Hosting and data gravity",
        body: "Local-first engines keep data on your machine; cloud BI tools move it. Compliance and cost both follow from that single decision.",
      },
      {
        label: "Pricing model",
        body: "Open-source engines are free with operational cost; SaaS analytics bill per seat, events, or tracked users. High-volume event streams change the ranking fast.",
      },
    ],
  },
  "dev-platforms": {
    intro: [
      "The largest category in the directory: model serving and inference (Groq, vLLM, DeepInfra, SiliconCloud), routing and gateways (LiteLLM, OpenRouter), local runtimes (Ollama, LM Studio), and AI coding agents (Aider, Cline, Cursor, Claude Code). The useful comparisons happen inside a sub-problem, not across all of it.",
      "The tray lets you select any 2 to 4 tools for the matrix, and the head-to-head pages below (Cursor vs Windsurf, Aider vs Cline, Groq vs vLLM and friends) cover the matchups developers search for most.",
    ],
    axes: [
      {
        label: "Serving versus routing versus building",
        body: "Inference platforms sell tokens per second; gateways normalize access across providers; local runtimes trade setup for zero per-token cost. Naming your sub-problem first makes every other column meaningful.",
      },
      {
        label: "Latency and throughput",
        body: "Serving platforms differ on real tokens-per-second under load, which marketing pages understate and production bills expose.",
      },
      {
        label: "Self-hosting depth",
        body: "Open-source runtimes and gateways keep your prompts and keys on your infrastructure; managed platforms trade that control for uptime and scale.",
      },
    ],
  },
};

/** Intro for a category landing, or null when the category has no copy yet. */
export function compareIntroFor(slug: string): CompareIntro | null {
  return COMPARE_INTROS[slug] ?? null;
}
