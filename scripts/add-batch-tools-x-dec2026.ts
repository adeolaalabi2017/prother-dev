/**
 * Batch Ingestion: X's December 2026 list (5 new entries: Nano Banana 3,
 * Muse Ember 1.1, GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.3 Astra).
 *
 * Every spec in this file was re-verified on 2026-12-12 against the canonical
 * vendor URL listed per entry. X passed names only, so each entry was sourced
 * from the vendor's own launch page or API docs before publishing.
 * Entries whose specs could not be sourced would be excluded, not guessed;
 * all five sourced cleanly.
 *
 * Note on "gpt-6.2" and "gpt-6.3": OpenAI shipped GPT-6.2 as two models
 * (Astra and Sol, November 17, 2026) and GPT-6.3 as one (Astra, December 11,
 * 2026). All three are listed separately, matching the directory's
 * per-model-entry pattern (GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra).
 *
 * Adheres strictly to AGENTS.md:
 * - Authentic brand assets committed to public/logos/<slug>.<ext>
 * - Zero em-dashes or en-dashes anywhere
 * - Honest pricing classifications (free | freemium | paid | open_source)
 * - Feature data populated at entry time (no new thin pages)
 */

export const NOW = Date.now();

// D1 category ids (categories table in the prother D1 database)
export const D1_AI_MODELS = "k17epqr8azy8tc0433j64ysjax8fbwze";

export const TOOLS_X_DEC2026 = [
  // 1. Nano Banana 3 - verified: Google blog + DeepMind model page + Google Cloud blog, Dec 8, 2026
  {
    id: "cmdecx26nano0000001",
    slug: "nano-banana-3",
    name: "Nano Banana 3",
    tagline: "Google's most precise image model: object-level edits, layered SVGs, and transparent PNGs",
    description:
      "Nano Banana 3 is Google's most precise image editing model: it isolates any object, splits flat images into editable layers, exports layered SVGs with live text, and upscales up to 8K.",
    websiteUrl: "https://deepmind.google/models/nano-banana/nano-banana-3/",
    docsUrl: "https://aistudio.google.com/models/nano-banana",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$0.034 per image (1K)",
    pricingNote:
      "Same price as Nano Banana 2.1: $0.034 per image at 1K via the Gemini API paid tier. Also included with Google AI Pro and Ultra subscriptions in the Gemini app and Google Flow.",
    hasApi: true,
    logoEmoji: "🍌",
    logoGradient: "from-yellow-400 to-amber-700",
    logoUrl: "/logos/nano-banana-3.svg",
    tagsPipe: "ai-models|google|image-editing|layers|svg|transparent-png",
    makerHandle: "@googledeepmind",
    status: "live",
    editorsPick: true,
    curated: true,
    features: {
      "Context Window": "Not applicable (image model)",
      Parameters: "Undisclosed",
      Modality: "Image generation and editing from text prompts",
      Licensing: "Proprietary (API)",
      "API Availability": "Gemini API, AI Studio, Google Flow, Adobe, Figma Weave, Comfy",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Nano Banana 3 launched December 8, 2026 as Google's best and most precise image model, built to turn image generation into a true editing workflow. It uses spatial understanding to identify and isolate the pixel boundaries of objects, so you can target a single object with a tap, doodle, or prompt while the rest of the scene stays untouched.\n\nThe layered workflow is the headline feature. A flat image can be prompted into separate background, object, and text layers, with the model filling in what was hidden behind each piece. Through the API or Google Flow you can request layered SVG outputs: live editable text and scene-aware effects, where shadows shift dynamically, labels conform to curved surfaces, and reflections react to background elements.\n\nPrecision touches include recoloring with exact hex codes, restyling text by naming a font, and transparent backgrounds for stickers, icons, and asset cutouts. Multi-turn edits hold up over long sessions, characters and products stay recognizable scene to scene, and native 1K and 2K outputs can upscale to 4K or 8K. Every image carries an imperceptible SynthID watermark and C2PA Content Credentials for origin verification. It is available in the Gemini app, Google Search, AI Studio, the Gemini API, Google Flow, Google Antigravity, and creative tools including Adobe, Figma Weave, Comfy, and Unreal Engine.",
      useCases: [
        {
          title: "Layered design and brand asset production",
          body: "Split a flat image into background, object, and text layers, or export layered SVGs with live editable text for design tools.",
        },
        {
          title: "Object-level photo editing",
          body: "Isolate and edit one object, move a product while lighting adjusts, or recolor with exact hex codes without disturbing the scene.",
        },
        {
          title: "Transparent stickers, icons, and cutouts",
          body: "Generate assets on transparent backgrounds, or pull subjects out of existing photos as clean cutouts.",
        },
      ],
      pros: [
        "Object-level editing that leaves the rest of the scene untouched",
        "Layer splitting and layered SVG outputs with live editable text",
        "Transparent backgrounds, hex-code color control, and font-name restyling",
        "Native 1K and 2K outputs with upscaling to 4K and 8K",
      ],
      cons: [
        "Availability of specific features varies by product surface",
        "Parameter count and architecture details undisclosed",
      ],
      alternatives: ["gemini-4-argon", "bananaimage", "bananaimg", "adobe-firefly"],
      pricingChecked: true,
    },
  },

  // 2. Muse Ember 1.1 - verified: Meta research blog + dev.meta.ai model page, Dec 8, 2026
  {
    id: "cmdecx26ember0000001",
    slug: "muse-ember-1-1",
    name: "Muse Ember 1.1",
    tagline: "Meta's smallest, cheapest multimodal model for high-volume agent and coding subtasks",
    description:
      "Muse Ember 1.1 is Meta's smallest multimodal model for high-volume agentic workflows: $0.07 per million input tokens, 1M context with no long-context premium, and native text, image, audio, and video input.",
    websiteUrl: "https://research.meta.ai/blog/muse-ember-1-1",
    docsUrl: "https://dev.meta.ai/models/muse-ember",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$0.07 per million input tokens",
    pricingNote:
      "$0.07 input / $0.35 output / $0.002 cached input per million tokens, 30% below Muse Ember 1.0, with no long-context premium. Free through December 15, 2026 on the Meta Model API, OpenRouter, Vercel, OpenCode, Oracle, and Google Cloud.",
    hasApi: true,
    logoEmoji: "♾️",
    logoGradient: "from-indigo-400 to-violet-800",
    logoUrl: "/logos/muse-ember-1-1.png",
    tagsPipe: "ai-models|meta|subagent|cheap|multimodal|foundation-models",
    makerHandle: "@metaai",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "1M tokens (up to 512K output)",
      Parameters: "Undisclosed",
      Modality: "Text, image, audio, video input, text output",
      Licensing: "Proprietary (API)",
      "API Availability": "Meta Model API (muse-ember-1.1), Muse Code, OpenRouter, Vercel, Oracle, Google Cloud, Cloudflare, Box",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Muse Ember 1.1 launched December 8, 2026 as an update to Meta's smallest and most cost-efficient model, the one built to carry the repeated work inside agent systems: targeted code changes, tool calls, and document extraction. Meta says it is smarter across agents, coding, and multimodal work at roughly half the cost per task of Muse Ember 1.0, scoring 40.8 on the Artificial Analysis Intelligence Index at $0.077 per task.\n\nThe model keeps the same input surface as its predecessor (native text, images, audio, video, and PDF) while Meta rebuilt the serving architecture so long prompts no longer spike costs: at 256K tokens of context, Muse Ember 1.1 costs about as much per generated token as Muse Ember 1.0 did at 48K. Pricing is $0.07 per million input tokens and $0.35 per million output, 30% below 1.0, with a 50% cut on cached input reads and the long-context premium removed entirely.\n\nIts intended role is the subagent: a larger model such as Muse Wonder plans, and Ember handles the volume. Benchmark results back the positioning, with best-in-class marks among its comparison set on Terminal-Bench 4.1 (54.0), AutomationBench-AA (42.2), and OSWorld 2.1 partial credit (75.7). It runs below Meta Superintelligence Scaling Framework high-risk thresholds in all three evaluated areas and is available today on the Meta Model API as muse-ember-1.1 and through OpenRouter, Vercel, OpenCode, Oracle, Google Cloud, Cloudflare, and Box.",
      useCases: [
        {
          title: "High-volume subagent execution",
          body: "Pair a large planner model with Ember for the repeated steps: tool calls, targeted code changes, and document extraction.",
        },
        {
          title: "Long-document processing on a budget",
          body: "Feed long inputs at $0.07 per million tokens with no long-context premium, thanks to sparse attention and cheaper cached reads.",
        },
        {
          title: "Multimodal agent workflows",
          body: "Work with text, images, audio, video, and PDF in one workflow so agents can use the information they need where they need it.",
        },
      ],
      pros: [
        "$0.07/$0.35 per million tokens with no long-context premium",
        "1M-token context that stays near-flat in cost as it grows",
        "Leads its class on agentic, coding, and OS-use benchmarks per Artificial Analysis",
        "Widely available: Meta Model API, Muse Code, OpenRouter, Vercel, and more",
      ],
      cons: [
        "A small model: hardest reasoning still belongs to a frontier model",
        "Parameter count undisclosed",
      ],
      alternatives: ["muse-wonder", "muse-glimmer", "haiku-5-5", "gpt-6-2-sol"],
      pricingChecked: true,
    },
  },

  // 3. GPT-6.2 Astra - verified: openai.com launch page + API model docs, Nov 17, 2026
  {
    id: "cmdecx26astra6200001",
    slug: "gpt-6-2-astra",
    name: "GPT-6.2 Astra",
    tagline: "OpenAI's frontier model for professional work, coding, and computer use at a 20% discount",
    description:
      "GPT-6.2 Astra is OpenAI's frontier model for the hardest projects: complex coding, computer use, and professional deliverables, at $8/$40 per million tokens, down 20% from GPT-6 Astra.",
    websiteUrl: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-6.2-astra",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$8 per million input tokens",
    pricingNote:
      "API rates per million tokens: $8 input / $0.40 cached input / $40 output, 20% below GPT-6 Astra with a deeper 60% cached-input discount. Batch at 50%, Fast at 2x, Ultrafast at 3x through February 28, 2027.",
    hasApi: true,
    logoEmoji: "🌐",
    logoGradient: "from-emerald-500 to-teal-800",
    logoUrl: "/logos/gpt-6-2-astra.svg",
    tagsPipe: "ai-models|openai|frontier|agentic|computer-use|professional-work",
    makerHandle: "@openai",
    status: "live",
    editorsPick: true,
    curated: true,
    features: {
      "Context Window": "1,050,000 tokens (922K max input, 128K max output)",
      Parameters: "Undisclosed",
      Modality: "Text and image input, text output",
      Licensing: "Proprietary (API)",
      "API Availability": "OpenAI API, ChatGPT Work, Codex, Google Cloud, Amazon Bedrock",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "GPT-6.2 Astra launched November 17, 2026 as OpenAI's new frontier model for professional work, succeeding GPT-6 Astra in the Astra line. It targets the hardest projects: complex coding, computer use down to individual parts in CAD and simulation tools, and slides, spreadsheets, and documents that follow professional conventions in fields like law, sales, finance, and accounting.\n\nThe launch benchmarks are strong: on Agents' Last Exam, a 5.2-point improvement over GPT-6 Astra at less than a third of the cost, and a new high on Terminal-Bench-Science 0.1 with a 9-point gain at less than one-third the cost. It also more than doubles Claude Fable 5.2's pass rate on the Harvey legal benchmark at about one-sixth of the cost. Output is more token-efficient, using 22% fewer tokens than GPT-6 Astra on internal GDPval v2.\n\nPricing moved down as quality moved up: $8 input, $0.40 cached input, and $40 output per million tokens, 20% below GPT-6 Astra with cached input 60% cheaper. The model meets the Critical threshold for cybersecurity and the High threshold for biological and chemical capabilities under OpenAI's Preparedness Framework, and is the first externally released OpenAI model to meet the High threshold for AI self-improvement, which is why it ships with expanded safeguards and monitoring. Available to all Plus, Pro, Enterprise, and Edu users in ChatGPT Work and Codex, and in the API as gpt-6.2-astra with Ultrafast at launch.",
      useCases: [
        {
          title: "Professional deliverables that match industry standards",
          body: "Produce slides, spreadsheets, and legal or financial documents that follow field conventions, with a state-of-the-art Harvey legal benchmark pass rate.",
        },
        {
          title: "Complex coding and computer use",
          body: "Implement and test changes in existing codebases, and drive CAD and simulation tools with precise computer use.",
        },
        {
          title: "Scientific research in the terminal",
          body: "Carry out scientific work with a new high on Terminal-Bench-Science 0.1 at less than one-third of GPT-6 Astra's cost.",
        },
      ],
      pros: [
        "Frontier quality with a 20% price cut and 60% cheaper cached input over GPT-6 Astra",
        "State-of-the-art on Agents' Last Exam, Terminal-Bench-Science, and Harvey legal benchmarks",
        "22% fewer output tokens on long professional workflows",
        "Ultrafast speed tier available at launch in the API and Codex",
      ],
      cons: [
        "Frontier pricing still puts it far above everyday models like GPT-6.2 Sol",
        "Tighter safeguards restrict some legitimate vulnerability research workflows",
      ],
      alternatives: ["gpt-6-astra", "gpt-6-3-astra", "gemini-4-carbon", "claude-opus-5-5"],
      pricingChecked: true,
    },
  },

  // 4. GPT-6.2 Sol - verified: openai.com launch page + API model docs, Nov 17, 2026
  {
    id: "cmdecx26sol62000001",
    slug: "gpt-6-2-sol",
    name: "GPT-6.2 Sol",
    tagline: "OpenAI's go-to everyday model: smarter and more efficient than GPT-6.1 Sol at the same price",
    description:
      "GPT-6.2 Sol is OpenAI's efficient, versatile everyday model for coding, agents, and daily work, keeping GPT-6.1 Sol's $2/$10 per million token prices while completing more tasks per plan.",
    websiteUrl: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$2 per million input tokens",
    pricingNote:
      "Carries forward GPT-6.1 Sol's API rates: $2 input / $0.10 cached input / $10 output per million tokens. Batch at 50%, Fast at 2x, Ultrafast at 3x through February 28, 2027.",
    hasApi: true,
    logoEmoji: "☀️",
    logoGradient: "from-amber-400 to-orange-700",
    logoUrl: "/logos/gpt-6-2-sol.svg",
    tagsPipe: "ai-models|openai|everyday|coding|agents|value",
    makerHandle: "@openai",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "1,050,000 tokens (922K max input, 128K max output)",
      Parameters: "Undisclosed",
      Modality: "Text and image input, text output",
      Licensing: "Proprietary (API)",
      "API Availability": "OpenAI API, ChatGPT Work, Codex, Google Cloud, Amazon Bedrock",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "GPT-6.2 Sol launched November 17, 2026 alongside GPT-6.2 Astra as OpenAI's efficient, versatile everyday model, taking over from GPT-6.1 Sol as the default for daily work in ChatGPT and Codex. OpenAI's own employees use it as their default model for both technical and non-technical tasks.\n\nThe pitch is straightforward: compared with GPT-6.1 Sol it is smarter and more efficient, so you complete more tasks within the same usage limits. On Cognition's FrontierCode 2.0 it comes within 0.5 points of the frontier GPT-6.2 Astra at about one-fifth the cost, and on OpenAI's LifeVal evaluation of challenging everyday tasks (shortlisting kindergartens, finding a home that fits a family's budget and commute, planning meals around a diagnosis) it outscores the previous frontier GPT-6 Astra at about one-seventh of the cost.\n\nIt keeps GPT-6.1 Sol's API pricing of $2 input and $10 output per million tokens, so the value proposition is pure upgrade. New Work chats default to Sol on consumer plans, it handles multi-step agentic workflows, and it is the first model for which the Ultrafast speed tier opened up to Pro 200 subscribers.",
      useCases: [
        {
          title: "Everyday coding and pull request work",
          body: "Review pull requests, revise code in response to feedback, and handle routine development tasks at $2 per million input tokens.",
        },
        {
          title: "Multi-step agentic workflows",
          body: "Power agents that need reliable tool calling and long context without frontier pricing.",
        },
        {
          title: "Everyday personal assistance",
          body: "Handle real-life planning tasks, where it outscores the previous frontier model at about one-seventh of the cost on LifeVal.",
        },
      ],
      pros: [
        "Same price as GPT-6.1 Sol with clearly higher capability",
        "Within 0.5 points of frontier GPT-6.2 Astra on FrontierCode 2.0 at one-fifth the cost",
        "1.05M-token context window with image input",
        "Ultrafast tier extended to Pro 200 subscribers",
      ],
      cons: [
        "Hardest problems still favor the Astra frontier tier",
        "Parameter count undisclosed",
      ],
      alternatives: ["gpt-6-1-sol", "gpt-6-2-astra", "muse-ember-1-1", "gemini-4-argon"],
      pricingChecked: true,
    },
  },

  // 5. GPT-6.3 Astra - verified: openai.com launch page + API model docs + changelog, Dec 11, 2026
  {
    id: "cmdecx26astra6300001",
    slug: "gpt-6-3-astra",
    name: "GPT-6.3 Astra",
    tagline: "OpenAI's newest flagship: native audio and video understanding plus persistent 24-hour reasoning",
    description:
      "GPT-6.3 Astra is OpenAI's new flagship model, first to natively perceive motion and sound, with persistent mode that can work a single request for up to 24 hours, at GPT-6.2 Astra's prices.",
    websiteUrl: "https://openai.com/index/introducing-gpt-6-3-astra/",
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$8 per million input tokens",
    pricingNote:
      "Unchanged from GPT-6.2 Astra: $8 input / $0.40 cached input / $40 output per million tokens. Above 272K input tokens long-context rates apply ($16 / $0.80 / $60). Supports Fast mode but not Ultrafast.",
    hasApi: true,
    logoEmoji: "🌐",
    logoGradient: "from-blue-500 to-indigo-800",
    logoUrl: "/logos/gpt-6-3-astra.svg",
    tagsPipe: "ai-models|openai|flagship|audio-video|persistent-mode|agentic",
    makerHandle: "@openai",
    status: "live",
    editorsPick: true,
    curated: true,
    features: {
      "Context Window": "1,050,000 tokens (922K max input, 128K max output)",
      Parameters: "Undisclosed",
      Modality: "Text, image, and audio input, text output (video via video understanding tool)",
      Licensing: "Proprietary (API)",
      "API Availability": "OpenAI API, ChatGPT, Codex, Google Cloud, Amazon Bedrock",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "GPT-6.3 Astra launched December 11, 2026 as OpenAI's new flagship for the hardest work, a generation above GPT-6.2 Astra. Two firsts define it. It is the first OpenAI model to perceive motion and sound directly, processing audio as native tokens and reading video with a video understanding tool that can revisit seconds of an hour-long recording at higher frame rates, catching tone changes and movements a transcript or still frames would miss. And it introduces persistent mode: in Codex or the Responses API, Astra can work a single request for hours, sometimes more than a day, questioning its assumptions and using what each attempt teaches it to improve the next.\n\nThe extra time pays off on OpenAI's hardest internal evaluations: given up to 24 hours per problem, persistent-mode Astra scored 78.5% on difficult open mathematical research problems (up from 67.3% at max effort) and 76.5% on KernelGen 1P for custom AI hardware kernels (up from 60.8%). Across published benchmarks it leads its comparison set on the Vals Index, Terminal-Bench 4.1, Vals Code Migration (89.6%), Terminal-Bench-Science, and the Harvey legal benchmark, at a fraction of Claude Fable 5.2's cost per task.\n\nBeyond engineering it is aimed at professional work: financial modeling, legal research through Astra for Law, and frontend and 3D design, where reviewers preferred its websites over GPT-6.2 Astra's in nearly four out of five comparisons. API prices are unchanged from GPT-6.2 Astra, ChatGPT usage limits for Plus, Pro, and Business users triple, and serving speeds are up 25%, making it OpenAI's fastest frontier model to date.",
      useCases: [
        {
          title: "Long-horizon autonomous engineering",
          body: "Enable persistent mode and let Astra work up to 24 hours on one request, from custom renderers to game balance testing.",
        },
        {
          title: "Audio and video analysis without transcription",
          body: "Ask questions about recordings directly: speaker tone, overlapping voices, on-screen movement, and how sound lines up with action.",
        },
        {
          title: "Professional and financial work",
          body: "Handle complex investment banking analysis, legal drafting, and long multi-document projects with higher polish.",
        },
      ],
      pros: [
        "First OpenAI model with native audio and video understanding",
        "Persistent mode works a single request for up to 24 hours",
        "Leads Terminal-Bench 4.1, Vals Code Migration, and science and legal benchmarks",
        "Same API price as GPT-6.2 Astra with 3x usage and 25% faster serving",
      ],
      cons: [
        "No Ultrafast mode, unlike GPT-6.2 Astra and Sol",
        "Persistent mode can use substantially more tokens",
      ],
      alternatives: ["gpt-6-2-astra", "gemini-4-carbon", "claude-opus-5-5", "muse-wonder"],
      pricingChecked: true,
    },
  },
];

// ── D1 statement generation (same shape as add-batch-tools-x-oct2026.ts) ──
export function generateD1Statements() {
  const statements: { deleteSql: string; deleteParam: string; insertSql: string; insertParams: unknown[] }[] = [];

  for (const tool of TOOLS_X_DEC2026) {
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
      null,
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

// ── Dash invariant check: no em/en dashes anywhere in the batch ──
export function checkInvariants(obj: unknown, pathStr = ""): void {
  if (typeof obj === "string") {
    if (obj.includes("\u2014") || obj.includes("\u2013")) {
      throw new Error(`Banned dash found at ${pathStr}: ${obj}`);
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((item, i) => checkInvariants(item, `${pathStr}[${i}]`));
  } else if (typeof obj === "object" && obj !== null) {
    Object.entries(obj as Record<string, unknown>).forEach(([k, v]) =>
      checkInvariants(v, `${pathStr}.${k}`),
    );
  }
}
