/**
 * Batch Ingestion: X's curated October 2026 AI tools/models list (14 new entries)
 * plus verified feature-data patches for 4 existing listings.
 *
 * Every spec in this file was re-verified on 2026-12-09 against the canonical
 * vendor URL listed per entry (the transfer file at
 * /home/dee/OpenBot/Shared/Transfers/x-curated-ai-tools-october-2026.md).
 * Entries whose specs could not be sourced were excluded, not guessed.
 *
 * Adheres strictly to AGENTS.md:
 * - Authentic brand assets committed to public/logos/<slug>.<ext>
 * - Zero em-dashes (\u2014) or en-dashes (\u2013)
 * - Honest pricing classifications (free | freemium | paid | open_source)
 * - Feature data populated at entry time (no new thin pages)
 */

export const NOW = Date.now();

// D1 category ids (categories table in the prother D1 database)
export const D1_AI_MODELS = "k17epqr8azy8tc0433j64ysjax8fbwze";
export const D1_DEV_PLATFORMS = "k175a9fam1rt3wjxfz0c2eyth18f2adb";

export const TOOLS_X_OCT2026 = [
  // 1. GPT-6.1 Terra - verified: AWS What's New Oct 26, 2026
  {
    id: "cmucrh2xterra20260000001",
    slug: "gpt-6-1-terra",
    name: "GPT-6.1 Terra",
    tagline: "Balanced OpenAI model for computer use and agentic business workflows, GA on Amazon Bedrock",
    description:
      "GPT-6.1 Terra is OpenAI's balanced GPT-6 family model for everyday agentic workloads, combining detailed visual reasoning, accurate computer use, and improved factuality with pricing at least 50% below GPT-6.1 Sol.",
    websiteUrl: "https://aws.amazon.com/about-aws/whats-new/2026/10/openai-gpt-6-1-terra-on-amazon-bedrock/",
    docsUrl: "https://docs.aws.amazon.com/bedrock/",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "Usage-based (per million tokens)",
    pricingNote:
      "Per-token pricing at least 50% lower than GPT-6.1 Sol and GPT-5.6 Terra, per AWS. Available via Amazon Bedrock APIs; ChatGPT Work and Codex can be configured to use it on Bedrock.",
    hasApi: true,
    logoEmoji: "🌐",
    logoGradient: "from-emerald-500 to-teal-800",
    logoUrl: "/logos/gpt-6-1-terra.svg",
    tagsPipe: "ai-models|openai|agentic|computer-use|bedrock|foundation-models",
    makerHandle: "@openai",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "1M input tokens",
      Parameters: "Undisclosed",
      Modality: "Text and image input, text output",
      Licensing: "Proprietary (API)",
      "API Availability": "Amazon Bedrock, ChatGPT Work, Codex",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "GPT-6.1 Terra is the newest model in OpenAI's Terra line, and it is aimed squarely at everyday business workloads rather than frontier benchmark chasing. AWS announced its general availability on Amazon Bedrock on October 26, 2026, positioning it as a balance of capability, speed, and cost efficiency.\n\nCompared with GPT-5.6 Terra, it adds detailed visual reasoning, more accurate computer use, and improved factuality and natural writing. In OpenAI's Agents' Last Exam evaluation it scored 15 percentage points higher than GPT-5.6 Terra, performed on par with GPT-6 Astra, and completed tasks more than three times faster than GPT-6 Astra and GPT-6.1 Sol. It supports a context window of up to 1 million input tokens and accepts both text and image inputs.\n\nTypical uses include drafting proposals, interpreting technical drawings, investigating codebases, and building agents that operate across business systems. Enterprises get the standard AWS controls for security, access governance, and invocation auditing.",
      useCases: [
        {
          title: "Agentic business workflows at balanced cost",
          body: "Run multi-step agents across business systems where GPT-6.1 Terra delivers on-par quality with GPT-6 Astra at at least 50% lower token pricing.",
        },
        {
          title: "Computer use and document understanding",
          body: "Drive desktop and browser agents, and interpret technical drawings or dense business documents with its detailed visual reasoning.",
        },
        {
          title: "Enterprise AI on governed infrastructure",
          body: "Invoke the model through Amazon Bedrock APIs with AWS controls for security, access governance, and audit of every model call.",
        },
      ],
      pros: [
        "On par with GPT-6 Astra while completing tasks more than 3x faster",
        "Token pricing at least 50% lower than GPT-6.1 Sol and GPT-5.6 Terra",
        "1M input token context window with text and image inputs",
        "Generally available on Amazon Bedrock with enterprise governance",
      ],
      cons: [
        "Aimed at everyday workloads, so hardest frontier problems still favor GPT-6 Astra",
        "Undisclosed parameter count and published benchmark coverage beyond OpenAI's own evaluations",
      ],
      alternatives: ["gpt-6-1-sol", "gpt-6-astra", "gemini-4-argon", "muse-wonder"],
      pricingChecked: true,
    },
  },

  // 2. Gemini 4 Argon - verified: Google blog Oct 13, 2026
  {
    id: "cmucrh2xargon20260000001",
    slug: "gemini-4-argon",
    name: "Gemini 4 Argon",
    tagline: "Google's frontier model for complex coding, analysis, and agentic work, GA for everyone",
    description:
      "Gemini 4 Argon is Google's frontier model for the hardest problems in coding, finance, legal, science, and security, generally available in October 2026 at $2 per million input tokens.",
    websiteUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
    docsUrl: "https://ai.google.dev/gemini-api/docs",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$2 per million input tokens",
    pricingNote:
      "Introductory API pricing: $2 input / $10 output per million tokens, with cached input tokens at 95% off. Available in AI Studio, the Gemini app, and Antigravity.",
    hasApi: true,
    logoEmoji: "💎",
    logoGradient: "from-blue-500 to-purple-800",
    logoUrl: "/logos/gemini-4-argon.svg",
    tagsPipe: "ai-models|google|gemini|agentic-coding|reasoning|foundation-models",
    makerHandle: "@googledeepmind",
    status: "live",
    editorsPick: true,
    curated: true,
    features: {
      "Context Window": "Undisclosed",
      Parameters: "Undisclosed",
      Modality: "Multimodal (text, image, audio, video)",
      Licensing: "Proprietary (API)",
      "API Availability": "Gemini API, AI Studio, Gemini app, Antigravity",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Gemini 4 Argon launched October 13, 2026 as Google's frontier model for everyone, built to solve the hardest problems in engineering, business, and science. Google says teams use it for large codebase refactoring, optimizing business workflows across legal, finance, and science, finding and patching critical cybersecurity vulnerabilities, and novel research in quantum computing, nuclear fusion, and life sciences.\n\nThe launch blog documents concrete autonomous results: running overnight inside Antigravity, Argon surfaced optimizations that cut the google/adk-python framework's in-memory session prep time by 40% in long sessions and sped up cold imports by 21%.\n\nPricing is deliberately aggressive for a frontier tier: $2 per million input tokens and $10 per million output tokens, with cached input tokens at 95% off. Two weeks later Google shipped Gemini 4 Carbon on the same introductory price, with Carbon ranking #1 on the Artificial Analysis Intelligence Index v5.0 at 59 while Argon remains the broadly available frontier option.",
      useCases: [
        {
          title: "Large codebase refactoring and performance work",
          body: "Delegate multi-file optimization tasks; at Google, Argon autonomously cut ADK session prep time by 40% and cold imports by 21%.",
        },
        {
          title: "Long-horizon business and research analysis",
          body: "Run finance, legal, and tax analysis workflows, plus scientific exploration from quantum chemistry to life sciences.",
        },
        {
          title: "Security vulnerability discovery and patching",
          body: "Find and patch critical vulnerabilities across codebases as part of a defense-driven security workflow.",
        },
      ],
      pros: [
        "Generally available frontier model from Google at a mid-tier price point",
        "$2/$10 per million tokens with cached input at 95% off",
        "Documented autonomous engineering results inside Antigravity",
        "Works across coding, business, security, and science domains",
      ],
      cons: [
        "Google has not published parameter count or context window",
        "The stronger Gemini 4 Carbon variant is pre-release and access-gated",
      ],
      alternatives: ["gemini-4-carbon", "gpt-6-1-terra", "muse-wonder", "claude-opus-5-5"],
      pricingChecked: true,
    },
  },

  // 3. Gemini 4 Carbon - verified: Google blog Oct 28, 2026
  {
    id: "cmucrh2xcarbon2026000001",
    slug: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    tagline: "Google's strongest frontier model with state-of-the-art cybersecurity and long-horizon capabilities",
    description:
      "Gemini 4 Carbon is Google's strongest model, ranking #1 on the Artificial Analysis Intelligence Index v5.0 at 59, with state-of-the-art cybersecurity defense scores and multi-day agentic runs.",
    websiteUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
    docsUrl: "https://ai.google.dev/gemini-api/docs",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$2 per million input tokens (announced)",
    pricingNote:
      "Will launch at the same introductory price as Argon: $2 input / $10 output per million tokens, cached input at 95% off. Currently pre-release with phased access through the Fairwind Program for vetted cyber defenders.",
    hasApi: true,
    logoEmoji: "🖤",
    logoGradient: "from-slate-600 to-black",
    logoUrl: "/logos/gemini-4-carbon.svg",
    tagsPipe: "ai-models|google|gemini|cybersecurity|long-horizon|foundation-models",
    makerHandle: "@googledeepmind",
    status: "live",
    editorsPick: true,
    curated: true,
    features: {
      "Context Window": "Undisclosed",
      Parameters: "Undisclosed",
      Modality: "Multimodal (text, image, audio, video)",
      Licensing: "Proprietary (pre-release access)",
      "API Availability": "Fairwind Program (phased access)",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Gemini 4 Carbon, announced October 28, 2026, is Google's strongest model with state-of-the-art cybersecurity and long-horizon capabilities. It ranks #1 on the recently updated v5.0 of the Artificial Analysis Intelligence Index at 59, and leads the cybersecurity defense lifecycle with SEC-bench Pro at 88.2% for finding vulnerabilities, ExploitGym at 54.8% for exploitation, and CWE-bench at 71.0% for patching.\n\nBuilt for sustained agentic workflows, Google's internal teams have seen Carbon run for days to persist through dead ends on complex, multi-step engineering tasks like root-causing and patching subtle bugs across large codebases and low-level systems. On web development it jumps +89 elo points to #4 (1768) on WebDev Arena.\n\nThe rollout is deliberately gated: Google is engaging the U.S. government's voluntary process for pre-release model testing, making Carbon available first to a subset of cyber defenders and gradually to additional trusted partners through the Fairwind Program before general availability. Pricing is announced at the same introductory tier as Argon: $2 per million input tokens and $10 per million output tokens.",
      useCases: [
        {
          title: "Cybersecurity defense across the full lifecycle",
          body: "Detect, validate, and remediate vulnerabilities with state-of-the-art scores: 88.2% SEC-bench Pro, 54.8% ExploitGym, 71.0% CWE-bench.",
        },
        {
          title: "Multi-day sustained engineering campaigns",
          body: "Run root-cause analysis and patching across large codebases for days, persisting through dead ends on long-horizon tasks.",
        },
        {
          title: "Full-stack web development",
          body: "Generate higher quality output and artifacts, reaching #4 (1768 elo) on WebDev Arena, +89 points over its predecessor tier.",
        },
      ],
      pros: [
        "#1 on the Artificial Analysis Intelligence Index v5.0 at 59",
        "State-of-the-art cybersecurity scores across detection, exploitation, and patching",
        "Runs for days on long-horizon engineering work per Google's internal teams",
        "Announced pricing matches Argon: $2/$10 per million tokens",
      ],
      cons: [
        "Pre-release: phased access through the Fairwind Program, not generally available yet",
        "Frontier cyber defense capability concentrates power in vetted partners only at launch",
      ],
      alternatives: ["gemini-4-argon", "claude-opus-5-5", "muse-wonder", "gpt-6-1-terra"],
      pricingChecked: true,
    },
  },

  // 4. Meta Muse Wonder - verified: TechCrunch Oct 12, 2026 + launch coverage + model card reporting
  {
    id: "cmucrh2xwonder202600001",
    slug: "muse-wonder",
    name: "Meta Muse Wonder",
    tagline: "Meta's first closed frontier model for long-running agentic tasks, via the Meta Model API",
    description:
      "Meta Muse Wonder is Meta Superintelligence Labs' first frontier model, built for long-running agentic work in coding, legal, and finance, priced at $4/$20 per million tokens through the Meta Model API.",
    websiteUrl: "https://ai.meta.com/",
    docsUrl: null,
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "$4 per million input tokens",
    pricingNote:
      "Meta Model API pricing: $4 input / $20 output per million tokens, roughly on par with Claude Opus 5.5. Muse Wonder Full is subscription-only inside Muse Code and is not served through the API.",
    hasApi: true,
    logoEmoji: "♾️",
    logoGradient: "from-sky-500 to-blue-800",
    logoUrl: "/logos/muse-wonder.png",
    tagsPipe: "ai-models|meta|agentic|frontier|foundation-models",
    makerHandle: "@metaai",
    status: "live",
    editorsPick: true,
    curated: true,
    features: {
      "Context Window": "1M tokens",
      Parameters: "Undisclosed",
      Modality: "Text, image, video, audio input, text output",
      Licensing: "Proprietary (API)",
      "API Availability": "Meta Model API, Muse Code",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Meta Muse Wonder launched October 12, 2026 as the first frontier model release from Meta Superintelligence Labs under Alexandr Wang, the company's first state-of-the-art model after a year of lightweight Muse Spark releases. It ships in two tiers: Muse Wonder, available to developers through the Meta Model API and Muse Code, and Muse Wonder Full, the larger variant reserved for Muse Code subscribers.\n\nThe models are built for long-running personal and professional agent work: multi-step tasks where the model holds a goal across many actions in coding, legal, and finance. The model card lists a 1 million token context window with text, image, video, and audio inputs, six reasoning-effort settings from minimal to max, plus tool calling, structured output, and computer use. Meta says the pair leads its own Personal Superintelligence Index and sets state-of-the-art marks on legal, finance, memory, and long-horizon coding evaluations.\n\nIndependent reception was strong but measured: Artificial Analysis scores Muse Wonder Full at about 56 on its Intelligence Index, in the Claude Sonnet 5.5 band and behind Claude Opus 5.5. Training ran on Meta's Prometheus data center in Ohio.",
      useCases: [
        {
          title: "Long-running professional agent work",
          body: "Delegate multi-hour coding, legal, and finance tasks that require holding a goal across many autonomous steps.",
        },
        {
          title: "Computer use and structured automation",
          body: "Drive desktop and browser agents with native computer use, tool calling, and structured output across six effort levels.",
        },
        {
          title: "Multimodal context ingestion",
          body: "Feed documents, images, video, and audio into a 1M-token context for synthesis and analysis in one pass.",
        },
      ],
      pros: [
        "Meta's first true frontier model, competitive within about five index points of the leaders",
        "1M-token context with text, image, video, and audio inputs",
        "Six reasoning-effort settings for cost versus quality tuning",
        "Available today through the Meta Model API and Muse Code",
      ],
      cons: [
        "Frontier pricing at $4/$20 per million tokens matches Opus 5.5 without beating it independently",
        "The strongest variant, Muse Wonder Full, is subscription-only and not served via the API",
        "Meta's full safety report was promised but not published at launch",
      ],
      alternatives: ["claude-opus-5-5", "gemini-4-argon", "gpt-6-1-terra", "deepseek-v4-1-flash"],
      pricingChecked: true,
    },
  },

  // 5. LFM3 - verified: Liquid AI blog Oct 27, 2026
  {
    id: "cmucrh2xlfm320260000001",
    slug: "lfm3",
    name: "LFM3",
    tagline: "Open-weight 2B-class multimodal Liquid Foundation Model family built for the edge",
    description:
      "LFM3 is Liquid AI's new generation of open-weight Liquid Foundation Models: six 2B-class models covering text, vision, audio, omni, and decision tasks, with a 256K context window on the text model.",
    websiteUrl: "https://www.liquid.ai/blog/lfm3",
    docsUrl: null,
    categoryId: D1_AI_MODELS,
    pricingModel: "open_source",
    startingPrice: "Free weights",
    pricingNote:
      "Open weights available for download today; also served through the Liquid API and Playground. Fine-tuning supported on a single GPU.",
    hasApi: true,
    logoEmoji: "💧",
    logoGradient: "from-cyan-400 to-blue-700",
    logoUrl: "/logos/lfm3.png",
    tagsPipe: "ai-models|open-weights|edge|on-device|multimodal|foundation-models",
    makerHandle: "@liquidai_",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "256K tokens (text model)",
      Parameters: "2B-class (1.7B base)",
      Modality: "Text, vision, audio, omni, decision",
      Licensing: "Open weights",
      "API Availability": "Liquid API, Playground",
      "Local Deployment": "Yes, about 1 GB at 4-bit",
    },
    editorial: {
      longDescription:
        "LFM3, announced October 27, 2026, is Liquid AI's third generation of Liquid Foundation Models, built for specialized intelligence on your own hardware. The family is multimodal by nature: six 2B-class models covering text, vision, audio, omni, and decision tasks, all trained from a shared LFM3-1.7B-Base on 22T tokens of pre-training with a new tri-hybrid architecture.\n\nEfficiency is the headline. The text model fits in about 1 GB at 4-bit precision and keeps a 256K token context window, with a full 128K-token context needing just 1.6 GB of KV cache. Benchmarks show LFM3-1.7B outperforming the previous LFM2.5-2.6B while using 35% fewer parameters, competing with models several times its size on agentic tasks: it leads instruction following and function calling on BFCL and ToolSandbox, and beats Qwen3.5-9B on browser and business-app automation benchmarks.\n\nPost-training went through four stages (SFT on 1.75T tokens, mixed RL, multi-domain on-policy distillation, and agentic RL in real harnesses). Every model can be fine-tuned on a single GPU, and on-device throughput is exceptional: on a single B300 GPU the model can produce 3.6 billion tokens per day at 1,024 concurrent requests.",
      useCases: [
        {
          title: "On-device and edge agents",
          body: "Run capable agentic and conversational models locally at about 1 GB with a 256K context window, no cloud dependency.",
        },
        {
          title: "Specialized intelligence via single-GPU fine-tuning",
          body: "Fine-tune any LFM3 model on your own data and workflows on one GPU to create a reliable domain expert.",
        },
        {
          title: "High-throughput parallel agent fleets",
          body: "Serve thousands of concurrent agents cheaply; Liquid ran 300,000+ LFM3-1.7B agents in parallel over the Enron email archive.",
        },
      ],
      pros: [
        "Six open-weight models covering text, vision, audio, omni, and decision tasks",
        "About 1 GB footprint at 4-bit with a 256K context window on the text model",
        "Beats models several times larger on instruction following and tool calling",
        "Fine-tunable on a single GPU with open weights available today",
      ],
      cons: [
        "2B-class scale loses to larger models on agentic coding and broad knowledge",
        "Young ecosystem compared with mainstream open model families",
      ],
      alternatives: ["nemotron-3-5-bolt-e4b", "embeddinggemma-2", "kimi-k3-1-pro", "hugging-face"],
      pricingChecked: true,
    },
  },

  // 6. Nemotron 3.5 Super VL - verified: NVIDIA blog Oct 15, 2026
  {
    id: "cmucrh2xsupvl202600001",
    slug: "nemotron-3-5-super-vl",
    name: "NVIDIA Nemotron 3.5 Super VL",
    tagline: "Open 120B vision-language model for always-on enterprise agents with OCR, tables, and charts",
    description:
      "Nemotron 3.5 Super VL is NVIDIA's open 120-billion-parameter vision-language model for agents that read webpages, PDFs, tables, and charts, shipping with open weights, datasets, and training recipes.",
    websiteUrl: "https://blogs.nvidia.com/blog/nemotron-3-5-super-vl/",
    docsUrl: null,
    categoryId: D1_AI_MODELS,
    pricingModel: "open_source",
    startingPrice: "Free weights",
    pricingNote:
      "Open weights, open datasets, and training recipes for on-prem or cloud deployment. Customization supported through NVIDIA post-training tooling; fine-tuning available via ModelScope ms-swift.",
    hasApi: true,
    logoEmoji: "🟩",
    logoGradient: "from-lime-500 to-green-800",
    logoUrl: "/logos/nemotron-3-5-super-vl.png",
    tagsPipe: "ai-models|nvidia|vision-language|open-weights|enterprise-agents|foundation-models",
    makerHandle: "@nvidia",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Undisclosed",
      Parameters: "120B",
      Modality: "Vision-language (images, webpages, PDFs, tables, charts)",
      Licensing: "Open weights + open datasets + recipes",
      "API Availability": "NVIDIA NIM, ModelScope",
      "Local Deployment": "Yes, on-prem or your own cloud",
    },
    editorial: {
      longDescription:
        "Nemotron 3.5 Super VL, released October 15, 2026, is NVIDIA's open 120-billion-parameter vision-language model aimed at what agents actually see in practice: optical character recognition, tables, charts, and structured information in webpages and documents. It processes a web page, extracts text, reads graphs, and returns insights, and it acts on that understanding.\n\nNVIDIA emphasizes openness as a control story: the model ships with open weights, open datasets, and training recipes, so organizations can run it wherever security and data-residency requirements dictate and adapt it to their own data, tools, policies, and workflows. Adoption is real: Scale AI, EY, Ramp, CrowdStrike, Atlassian, Perplexity, Salesforce, and Dassault Systèmes are among the organizations post-training or integrating it for finance, security, and enterprise search workloads.\n\nThe same October release expanded the Nemotron family down the stack with Nemotron 3.5 Bolt models (74B-A9B 24GB and Bolt E4B 4GB) for local agentic intelligence on NVIDIA desktop and edge hardware.",
      useCases: [
        {
          title: "Document and webpage understanding for agents",
          body: "Extract text from OCR, tables, charts, and PDFs so agents can reason over real enterprise documents.",
        },
        {
          title: "On-prem sovereign deployments",
          body: "Run the open weights wherever data-residency rules require, with open datasets and recipes for full control.",
        },
        {
          title: "Domain-specialized post-training",
          body: "Customize for finance, security, medical, or engineering workflows, as EY, Ramp, CrowdStrike, and others already do.",
        },
      ],
      pros: [
        "Open 120B vision-language model with weights, datasets, and recipes published",
        "Targeted at real agent workloads: OCR, tables, charts, webpages, PDFs",
        "Broad enterprise adoption with documented customizations",
        "Runs on-prem for security and data-residency control",
      ],
      cons: [
        "120B scale needs serious hardware for self-hosting",
        "Context window not published in the launch materials",
      ],
      alternatives: ["gemini-4-argon", "muse-wonder", "nemotron-3-5-bolt-e4b", "hugging-face"],
      pricingChecked: true,
    },
  },

  // 7. Nemotron 3.5 Bolt E4B - verified: NVIDIA Research page Oct 23, 2026 + NVIDIA blog
  {
    id: "cmucrh2xbolt2026000001",
    slug: "nemotron-3-5-bolt-e4b",
    name: "NVIDIA Nemotron 3.5 Bolt E4B",
    tagline: "4GB-class open model for fast local conversational and physical agents on RTX and Jetson",
    description:
      "Nemotron 3.5 Bolt E4B is NVIDIA's small open model built for fast local voice assistants, interactive characters, and embedded interfaces, running on GeForce RTX, Jetson, and RTX/DGX Spark in 4GB-class memory.",
    websiteUrl: "https://research.nvidia.com/labs/nemotron/Nemotron-3.5-Bolt-E4B-4GB/",
    docsUrl: null,
    categoryId: D1_AI_MODELS,
    pricingModel: "open_source",
    startingPrice: "Free weights",
    pricingNote:
      "Open weights sized for 4GB-class local systems. Designed to run alongside other applications on consumer NVIDIA hardware with native quantization.",
    hasApi: false,
    logoEmoji: "⚡",
    logoGradient: "from-lime-400 to-emerald-800",
    logoUrl: "/logos/nemotron-3-5-bolt-e4b.png",
    tagsPipe: "ai-models|nvidia|local-agents|on-device|open-weights|voice",
    makerHandle: "@nvidia",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Undisclosed",
      Parameters: "E4B (4GB class)",
      Modality: "Conversation, persona, multi-turn tool use",
      Licensing: "Open weights",
      "API Availability": "Weights download (no hosted API)",
      "Local Deployment": "Yes, RTX, Jetson, RTX/DGX Spark",
    },
    editorial: {
      longDescription:
        "Nemotron 3.5 Bolt E4B is the small end of NVIDIA's October 15, 2026 Nemotron 3.5 release, documented in detail on the NVIDIA Research model page. It is built for physical and conversational agents on GeForce RTX, Jetson, and RTX/DGX Spark hardware, combining natural conversation with multi-turn agentic capability for fast local voice assistants, interactive characters, and embedded interfaces.\n\nThe benchmark suite targets a different mix than typical LLM leaderboards: roleplay and persona fidelity (80.6 RoleMRC role identity, 82.5 Brevity Bench), instruction hierarchy and control (84.8 IHEval), and multi-turn tool use (68.8 ToolSandbox, 63.4 When2Call-MT for knowing when to call, clarify, or abstain). Against comparable local models like Qwen 3.5 4B and Gemma 4 E4B it leads most conversation and control metrics at a similar memory footprint.\n\nIts bigger sibling, Bolt 74B-A9B 24GB, fits a 24GB RTX/DGX Spark with native 2-bit quantization and is the #1 open model in its class on PinchBench.",
      useCases: [
        {
          title: "Local voice assistants and characters",
          body: "Power always-listening conversational agents that stay on-device, honoring persona and behavioral constraints.",
        },
        {
          title: "Embedded and edge robotics agents",
          body: "Run multi-turn tool-calling agents on Jetson-class hardware for physical devices and kiosks.",
        },
        {
          title: "Privacy-first desktop agents",
          body: "Give RTX desktop users agentic help without sending workloads to the cloud.",
        },
      ],
      pros: [
        "Runs in 4GB-class memory on consumer RTX, Jetson, and DG Spark hardware",
        "Leads comparable local models on persona, instruction control, and tool use",
        "Open weights for fully local deployment",
        "Balanced time-to-first-token and VRAM profile for real-time interaction",
      ],
      cons: [
        "Small model: loses to frontier models on deep coding and knowledge work",
        "No hosted API: you run it yourself",
      ],
      alternatives: ["lfm3", "embeddinggemma-2", "hugging-face", "nemotron-3-5-super-vl"],
      pricingChecked: true,
    },
  },

  // 8. EmbeddingGemma 2 - verified: Google blog Oct 6, 2026
  {
    id: "cmucrh2xembed202600001",
    slug: "embeddinggemma-2",
    name: "EmbeddingGemma 2",
    tagline: "Open 740M multimodal embedding model unifying text, code, images, video, and audio on device",
    description:
      "EmbeddingGemma 2 is Google's open, 740-million-parameter embedding model that natively maps text, code, images, video, and audio into one shared vector space for on-device, privacy-first search and RAG.",
    websiteUrl: "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/",
    docsUrl: null,
    categoryId: D1_AI_MODELS,
    pricingModel: "open_source",
    startingPrice: "Free (Apache 2.0)",
    pricingNote:
      "Released under the commercially permissive Apache 2.0 license. Built on the Gemma 4 architecture from the same technology as the Gemini Embedding model.",
    hasApi: false,
    logoEmoji: "🧭",
    logoGradient: "from-blue-400 to-indigo-700",
    logoUrl: "/logos/embeddinggemma-2.png",
    tagsPipe: "ai-models|google|embeddings|on-device|search|open-weights",
    makerHandle: "@googledeepmind",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Embedding model (not generative)",
      Parameters: "740M",
      Modality: "Text, code, image, video, audio embeddings",
      Licensing: "Apache 2.0",
      "API Availability": "Weights download (no hosted API)",
      "Local Deployment": "Yes, on-device",
    },
    editorial: {
      longDescription:
        "EmbeddingGemma 2, launched October 6, 2026, is the second generation of Google's lightweight embedding model and the most capable option for on-device multimodal embeddings. Where the first EmbeddingGemma handled text, version 2 natively maps combinations of text, code, images, video, and audio into a single unified embedding space, built on the Gemma 4 architecture and released under Apache 2.0.\n\nThe scale of the first model's adoption tells the story: more than 20 million downloads, powering on-device search tools and privacy-first retrieval augmented generation pipelines. Version 2 keeps the same promise at higher fidelity: find a specific video clip from a voice memo, or search hours of audio recordings with a text query, all processed by a single natively multimodal model on consumer hardware.\n\nIt is built from the same technology as Google's Gemini Embedding model, giving developers a small open model that behaves like the hosted frontier alternative.",
      useCases: [
        {
          title: "On-device multimodal semantic search",
          body: "Search across video clips, images, audio recordings, and documents with one unified embedding space, fully offline.",
        },
        {
          title: "Privacy-first RAG pipelines",
          body: "Embed enterprise documents and media locally so retrieval happens without data leaving the device.",
        },
        {
          title: "Cross-modal retrieval applications",
          body: "Query hours of audio with text, or find related images from a code or document query.",
        },
      ],
      pros: [
        "Natively multimodal: text, code, image, video, and audio in one vector space",
        "740M parameters sized for real on-device inference",
        "Apache 2.0 license with commercial use allowed",
        "Heir to 20M+ downloads of developer trust from EmbeddingGemma 1",
      ],
      cons: [
        "Embedding model only: does not generate text or answers",
        "740M scale trades some accuracy against large hosted embedding APIs",
      ],
      alternatives: ["hugging-face", "lfm3", "nemotron-3-5-bolt-e4b", "chroma"],
      pricingChecked: true,
    },
  },

  // 9. Genie 4 - verified: Google DeepMind blog Oct 27, 2026
  {
    id: "cmucrh2xgenie202600001",
    slug: "genie-4",
    name: "Genie 4",
    tagline: "DeepMind world model for real-time interactive simulation with native audio",
    description:
      "Genie 4 is Google DeepMind's new world model bringing unprecedented realism and native audio to real-time interactive simulation, with natural-language steering for camera, weather, and characters.",
    websiteUrl: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-genie-4/",
    docsUrl: null,
    categoryId: D1_AI_MODELS,
    pricingModel: "free",
    startingPrice: "Research preview",
    pricingNote:
      "Announced October 27, 2026 as DeepMind research on world models. Not a generally available product; no public API or consumer access at launch.",
    hasApi: false,
    logoEmoji: "🌍",
    logoGradient: "from-amber-400 to-rose-700",
    logoUrl: "/logos/genie-4.png",
    tagsPipe: "ai-models|deepmind|world-model|simulation|research|generative",
    makerHandle: "@googledeepmind",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Not applicable (world model)",
      Parameters: "Undisclosed",
      Modality: "Interactive worlds with native audio",
      Licensing: "Proprietary (research preview)",
      "API Availability": "Not generally available",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Genie 4, announced October 27, 2026, is Google DeepMind's new world model for real-time interactive simulation. You set an event in motion and steer scenes in real time using natural language: moving the camera, changing the weather, or introducing new characters. Every world also generates native audio on the fly, including ambient sounds, music, and interactive dialogue.\n\nArchitecturally it incorporates capabilities from the Gemini family: Gemini Omni anchors simulations in real-world appearance and behavior, while other Gemini models provide the complex reasoning needed to keep a simulation coherent and continuous over long horizons.\n\nGoogle frames simulation as a crucial step toward AGI: a safe training environment for agents, robotics, and generative environments. This is a research announcement, not a product launch: there is no public API or consumer product surface at launch, so we list it as a research preview.",
      useCases: [
        {
          title: "Safe agent and robotics training environments",
          body: "Train agents inside realistic simulated worlds where failures cost nothing and scenarios are steerable by language.",
        },
        {
          title: "Generative interactive environments",
          body: "Explore playable, steerable worlds with native audio: ambient sound, music, and dialogue generated on the fly.",
        },
        {
          title: "Simulation research",
          body: "Study long-horizon world coherence, a key ingredient DeepMind ties to progress toward AGI.",
        },
      ],
      pros: [
        "Real-time interactive simulation with unprecedented realism",
        "Native audio generation: ambient sound, music, interactive dialogue",
        "Natural-language steering of camera, weather, and characters",
        "Builds on Gemini Omni for grounded real-world appearance and behavior",
      ],
      cons: [
        "Research preview only: no public API or consumer access at launch",
        "No published specs: parameters, pricing, and availability are undisclosed",
      ],
      alternatives: ["gemini-4-argon", "veo", "google-flow", "hugging-face"],
      pricingChecked: true,
    },
  },

  // 10. Azure AI Speech LLM 09-2026 - verified: Microsoft Foundry DevBlog Oct 2026
  {
    id: "cmucrh2xspeech202600001",
    slug: "azure-ai-speech-llm",
    name: "Azure AI Speech LLM 09-2026",
    tagline: "Azure transcription model update adding 25 languages, up to 2x faster processing, and cleaner output",
    description:
      "The 09-2026 Azure AI Speech LLM update expands transcription to 50 languages across 60+ locales with 11 new Indic languages, up to 25% better token error rates, and 2x faster processing.",
    websiteUrl: "https://devblogs.microsoft.com/foundry/announcing-azure-ai-speech-llm-09-2026/",
    docsUrl: "https://learn.microsoft.com/azure/ai-services/speech-service/",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "Usage-based (Azure AI Speech)",
    pricingNote:
      "Consumption pricing through the Azure AI Speech service (Speech-to-text REST API). The 09-2026 model release is included in standard transcription billing.",
    hasApi: true,
    logoEmoji: "🎙️",
    logoGradient: "from-blue-500 to-cyan-700",
    logoUrl: "/logos/azure-ai-speech-llm.png",
    tagsPipe: "ai-models|azure|microsoft|speech-to-text|transcription|multilingual",
    makerHandle: "@azure",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Streaming audio (undisclosed length)",
      Parameters: "Undisclosed",
      Modality: "Speech to text (multilingual, diarization)",
      Licensing: "Proprietary (Azure service)",
      "API Availability": "Azure AI Speech REST API",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Azure AI Speech LLM 09-2026 is the October 2026 update to Microsoft's LLM-powered transcription stack in Azure AI Speech. The release expands locale support to 50 languages covering more than 60 locales, adding 11 Indic languages (Assamese, Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, Telugu, Urdu) plus Catalan, Malay, and Welsh, with better handling of regional variants like British, American, and Indian English in one input.\n\nQuality gains are measured, not just claimed: up to 25% improvement in Token Error Rate and 37% in Entity Error Rate across internal and public benchmarks like GigaSpeech and VoxPopuli, with particular gains on earnings-domain entities for financial scenarios. Processing is up to 2x faster than the previous 2607 release, especially for short audio at high concurrency. Robustness work keeps silence from being transcribed as content, reducing hallucinations for downstream applications.\n\nMultilingual mode is on by default: the model detects and switches languages inside a single conversation, so a clinical transcript can mix Arabic, Hindi, and Indian English without locale hints.",
      useCases: [
        {
          title: "Multilingual call and meeting transcription",
          body: "Transcribe conversations that switch languages mid-stream, with diarization and no locale hints required.",
        },
        {
          title: "Indic and regional language coverage",
          body: "Serve users across 11 new Indic languages plus Catalan, Malay, and Welsh within one model.",
        },
        {
          title: "High-volume financial and clinical transcription",
          body: "Cut entity errors by up to 37% on earnings-domain and clinical audio while processing up to 2x faster.",
        },
      ],
      pros: [
        "50 languages across 60+ locales, including 11 new Indic languages",
        "Up to 25% token error rate and 37% entity error rate improvement",
        "Up to 2x faster processing, best on short audio at high concurrency",
        "Multilingual mode with automatic language detection by default",
      ],
      cons: [
        "Azure service: consumption pricing and regional availability apply",
        "Proprietary model with no on-prem or open-weight option",
      ],
      alternatives: ["mai-transcribe-2-streaming", "assemblyai", "whisper", "deepgram"],
      pricingChecked: true,
    },
  },

  // 11. Amazon Nova 2.5 Sonic - verified: AWS What's New Oct 5, 2026
  {
    id: "cmucrh2xsonic202600001",
    slug: "nova-2-5-sonic",
    name: "Amazon Nova 2.5 Sonic",
    tagline: "AWS speech-to-speech model for real-time voice agents with improved reasoning and tool calling",
    description:
      "Amazon Nova 2.5 Sonic is AWS's latest speech-to-speech model for natural, real-time voice agents, generally available October 2026 with improved reasoning, instruction following, and tool-calling accuracy.",
    websiteUrl: "https://aws.amazon.com/about-aws/whats-new/2026/10/amazon-nova-2.5-sonic/",
    docsUrl: "https://docs.aws.amazon.com/nova/",
    categoryId: D1_AI_MODELS,
    pricingModel: "paid",
    startingPrice: "Usage-based (Amazon Bedrock)",
    pricingNote:
      "Generally available on Amazon Bedrock with per-use model pricing. Optimized for lower latency in real-time voice applications.",
    hasApi: true,
    logoEmoji: "🔊",
    logoGradient: "from-orange-400 to-amber-800",
    logoUrl: "/logos/nova-2-5-sonic.png",
    tagsPipe: "ai-models|aws|voice-agents|speech-to-speech|bedrock|real-time",
    makerHandle: "@awscloud",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Undisclosed",
      Parameters: "Undisclosed",
      Modality: "Speech to speech (real-time)",
      Licensing: "Proprietary (AWS)",
      "API Availability": "Amazon Bedrock",
      "Local Deployment": "No",
    },
    editorial: {
      longDescription:
        "Amazon Nova 2.5 Sonic reached general availability on October 5, 2026 as AWS's latest speech-to-speech model for natural, real-time voice agents. The release brings improved reasoning, instruction following, and tool-calling accuracy to real-time voice applications, with lower latency for faster, more natural interactions.\n\nThe practical difference shows in agentic customer service: a voice agent built on Nova 2.5 Sonic can maintain context across a conversation, follow multi-step instructions, and use connected tools to complete customer tasks end to end, for example looking up an order, checking return eligibility, and initiating a return within one conversation.\n\nAWS positions the model for developers building voice agents that need to act, not just talk: the combination of speech understanding, reasoning, and tool execution in one real-time loop is what distinguishes a speech-to-speech model from a transcribe-then-answer pipeline.",
      useCases: [
        {
          title: "Agentic customer service over voice",
          body: "Let a voice agent look up orders, check return eligibility, and complete multi-step tasks inside one live conversation.",
        },
        {
          title: "Real-time voice applications",
          body: "Build natural conversational interfaces with lower latency and improved instruction following.",
        },
        {
          title: "Tool-connected voice workflows",
          body: "Give voice agents accurate tool-calling so spoken requests trigger real business actions.",
        },
      ],
      pros: [
        "Speech-to-speech in one real-time loop, no transcribe-then-answer pipeline",
        "Improved reasoning, instruction following, and tool-calling accuracy",
        "Lower latency for natural interactions",
        "Generally available on Amazon Bedrock",
      ],
      cons: [
        "AWS proprietary: usage-based Bedrock pricing applies",
        "Parameter count and context window undisclosed",
      ],
      alternatives: ["mai-voice-2-1", "assemblyai", "azure-ai-speech-llm", "bedrock-agentcore"],
      pricingChecked: true,
    },
  },

  // 12. Cloudflare Clef - verified: Cloudflare blog Oct 1, 2026
  {
    id: "cmucrh2xclef2026000001",
    slug: "cloudflare-clef",
    name: "Cloudflare Clef",
    tagline: "Open-source 27B decision model returning typed answers with calibrated probabilities",
    description:
      "Clef is Cloudflare's open-source decision model, built on a 27B base with schema-bound outputs and Brier-calibrated probabilities for classification, routing, and agent decisions on Workers AI.",
    websiteUrl: "https://blog.cloudflare.com/clef-decision-models",
    docsUrl: "https://developers.cloudflare.com/workers-ai/",
    categoryId: D1_AI_MODELS,
    pricingModel: "open_source",
    startingPrice: "Free weights",
    pricingNote:
      "Open-source decision models (Clef on a 27B base, Clef-flash on a 9B base), served on Cloudflare Workers AI with usage-based pricing; open weights for self-hosting.",
    hasApi: true,
    logoEmoji: "🧿",
    logoGradient: "from-orange-400 to-yellow-700",
    logoUrl: "/logos/cloudflare-clef.png",
    tagsPipe: "ai-models|cloudflare|decision-models|classification|routing|open-source",
    makerHandle: "@cloudflare",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      "Context Window": "Undisclosed",
      Parameters: "27B (Qwen3.8 base)",
      Modality: "Text (typed decision outputs)",
      Licensing: "Open source",
      "API Availability": "Cloudflare Workers AI",
      "Local Deployment": "Yes (open weights)",
    },
    editorial: {
      longDescription:
        "Clef, introduced October 1, 2026, is Cloudflare's family of open-source decision models: small models that return typed, schema-bound answers with probabilities instead of free-form prose, for classification, routing, and agent decision points. The flagship Clef is built on a Qwen3.8-27B base with a rank-256 low-rank adapter routing head; the faster Clef-flash uses a Qwen3.5-9B base.\n\nTraining is what makes it interesting. Cloudflare froze the base models and jointly optimized the routing head, using label-smoothed cross-entropy for valid schema outputs paired with Brier loss to refine probability calibration. A secondary objective called Reinforcement Learning for Calibrated Decisions (RLCD) grants partial credit to adjacent ordinal choices and rewards fully precise record outputs. The result: reliable accuracy in classification and calibrated confidence you can threshold on.\n\nBoth models run on Cloudflare Workers AI, so the natural home is inside workers doing real-time routing and agentic workflow decisions at the edge.",
      useCases: [
        {
          title: "Classification and routing at the edge",
          body: "Return typed answers with probabilities for routing requests or records, runnable on Workers AI with low latency.",
        },
        {
          title: "Agent decision points",
          body: "Give agents a cheap, calibrated decider for choose-next-step, classify-intent, and score-confidence calls.",
        },
        {
          title: "Self-hosted decision models",
          body: "Use the open weights for on-prem classification where schema-bound outputs and calibration matter.",
        },
      ],
      pros: [
        "Open-source decision models purpose-built for classification and routing",
        "Schema-bound outputs with Brier-calibrated probabilities",
        "Runs on Workers AI at the edge, or self-hosted from open weights",
        "Clef-flash variant trades a little accuracy for much lower latency",
      ],
      cons: [
        "Decision specialist: not a general-purpose chat or coding model",
        "Context window and full benchmark suite not published in the launch post",
      ],
      alternatives: ["clef-flash", "cloudflare-workers-ai", "hugging-face", "strands-agents"],
      pricingChecked: true,
    },
  },

  // 13. Amazon Bedrock AgentCore - verified: AWS product page + release notes + October ICYMI
  {
    id: "cmucrh2xcore202600001",
    slug: "bedrock-agentcore",
    name: "Amazon Bedrock AgentCore",
    tagline: "AWS platform for building and running production AI agents, with CLI 1.0 GA and gateway fallback",
    description:
      "Amazon Bedrock AgentCore is AWS's platform for building, deploying, and running AI agents at scale: managed runtime, memory, gateway, identity, browser, and code interpreter, now with CLI v1.0.",
    websiteUrl: "https://aws.amazon.com/bedrock/agentcore/",
    docsUrl: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html",
    categoryId: D1_DEV_PLATFORMS,
    pricingModel: "paid",
    startingPrice: "Usage-based",
    pricingNote:
      "Usage-based pricing for Runtime, Gateway, Memory, and other AgentCore services; the AgentCore CLI is open source (@aws/agentcore). See the AWS pricing page for current rates.",
    hasApi: true,
    logoEmoji: "🤖",
    logoGradient: "from-orange-500 to-purple-800",
    logoUrl: "/logos/bedrock-agentcore.png",
    tagsPipe: "dev-platforms|aws|agent-infrastructure|runtime|gateway|memory",
    makerHandle: "@awscloud",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      SDKs: "AgentCore CLI v1.0, SDKs, CDK constructs",
      "Local inference": "Local emulator for agent testing",
      "Model hub": "Bedrock models plus any model via Gateway",
      "GPU scaling": "Managed serverless runtime",
      License: "Proprietary service (CLI open source)",
      "Free tier": "Usage-based pricing",
    },
    editorial: {
      longDescription:
        "Amazon Bedrock AgentCore is AWS's managed platform for taking AI agents from laptop to production: serverless runtime for agent workloads, memory with usage-based pricing, a gateway that fronts any model provider, identity, managed headless browser sessions, a code interpreter, and automated evaluations. Production reads confirm the October 2026 wave of updates.\n\nThe October highlights, per AWS release notes and announcements: AgentCore CLI version 1.0 reached GA on October 28 with faster startup, a consistent command structure, a redesigned interactive terminal, and a thin CDK app built on @aws/agentcore-cdk constructs. AgentCore Gateway now supports Bedrock InvokeModel APIs with automatic model fallback routing, so traffic follows a provider chain when primaries throttle or fail, with circuit-breaker behavior. AWS Step Functions workflows can now be used as tools for AI agents through the Gateway, letting an agent trigger and monitor multi-step business processes. Web Answer reached GA as a managed tool returning synthesized, cited answers grounded in web sources.\n\nThe component surface is broad and GA-grade: Identity for OAuth token management, Observability with OpenTelemetry, Browser, Code Interpreter, and Evaluations with 13 built-in evaluators.",
      useCases: [
        {
          title: "Production agent deployment without infrastructure",
          body: "Run agents on managed serverless runtime with memory, identity, observability, and evaluations included.",
        },
        {
          title: "Resilient multi-provider model routing",
          body: "Route traffic through AgentCore Gateway with automatic fallback when a primary model throttles or fails.",
        },
        {
          title: "Agents that trigger real business processes",
          body: "Expose AWS Step Functions workflows as agent tools so agents run and monitor multi-step operations.",
        },
      ],
      pros: [
        "Full managed stack: runtime, memory, gateway, identity, browser, code interpreter",
        "CLI 1.0 GA with faster startup and a consistent command structure",
        "Gateway model fallback keeps agents alive when providers throttle",
        "Step Functions integration turns business workflows into agent tools",
      ],
      cons: [
        "AWS-proprietary platform with usage-based pricing across services",
        "Deep AWS integration is a strength for AWS shops and a lock-in risk otherwise",
      ],
      alternatives: ["strands-agents", "digitalocean-agents", "boat", "superserve"],
      pricingChecked: true,
    },
  },

  // 14. Strands Agents - verified: strandsagents.com + October coverage
  {
    id: "cmucrh2xstrands20260001",
    slug: "strands-agents",
    name: "Strands Agents",
    tagline: "Open-source toolkit for production AI agents with harness, sandbox, evals, and voice",
    description:
      "Strands Agents is the open-source toolkit for production AI agents in TypeScript, Python, and Rust: an assembled harness, Box sandbox, shell, evals with red teaming, Decider routing, and bidirectional voice.",
    websiteUrl: "https://strandsagents.com/",
    docsUrl: "https://strandsagents.com/",
    categoryId: D1_DEV_PLATFORMS,
    pricingModel: "open_source",
    startingPrice: "Free, open source",
    pricingNote:
      "Open-source SDK and tools (TypeScript, Python, Rust). Deploy on AgentCore Runtime, SageMaker, Lambda, EKS, Google Cloud, or locally; costs come from the compute you choose.",
    hasApi: false,
    logoEmoji: "🧬",
    logoGradient: "from-violet-500 to-fuchsia-800",
    logoUrl: "/logos/strands-agents.svg",
    tagsPipe: "dev-platforms|open-source|agent-framework|harness|sandbox|voice-agents",
    makerHandle: "@strandsagents",
    status: "live",
    editorsPick: false,
    curated: true,
    features: {
      SDKs: "TypeScript, Python, Rust",
      "Local inference": "Yes (Strands Box local sandbox)",
      "Model hub": "Any provider: Bedrock, Gemini Live, OpenAI Realtime",
      "GPU scaling": "AgentCore Runtime, SageMaker, Lambda, EKS",
      License: "Open source",
      "Free tier": "Free, open source",
    },
    editorial: {
      longDescription:
        "Strands Agents is an open-source toolkit for building production AI agents, with first-class TypeScript, Python, and Rust support. The October 2026 wave matured the toolkit across its whole surface, as documented on strandsagents.com and in AWS's October agent updates.\n\nThe pieces fit together unusually well for an OSS agent stack. The Strands harness is a state-of-the-art fully assembled agent harness you can compose with the Harness SDK, persist sessions, and give long-term memory. Strands Box runs agents in a sandbox with controlled access, combining OS isolation with semantic policy (a local preview in October per AWS), and /shell gives agents a virtual shell designed for safe use. /evals validates agents before you ship, with 30-plus evaluators covering quality, trajectory, multimodal, safety, and red teaming. The Strands Decider routes, classifies, and scores with confidence using its own model family (from 2B to 31B Gemma-based variants), trainable on your data. Bidirectional voice agents (BidiAgent) reached GA, connecting to Bedrock Nova Sonic, Google Gemini Live, or OpenAI Realtime.\n\nDeployment targets span AgentCore Runtime, SageMaker, Lambda, EKS, Google Cloud, or your laptop, and /stash mounts agent context sources as files with progressive disclosure.",
      useCases: [
        {
          title: "Production agent harness without glue code",
          body: "Start from a fully assembled harness with sessions, memory, and skills instead of stitching libraries together.",
        },
        {
          title: "Sandboxed agent execution",
          body: "Run agents inside Strands Box with OS isolation and semantic policy, and give them a safe virtual shell.",
        },
        {
          title: "Voice and evaluated agents",
          body: "Ship bidirectional voice agents on Nova Sonic, Gemini Live, or OpenAI Realtime, and gate releases on /evals scores.",
        },
      ],
      pros: [
        "Open source with TypeScript, Python, and Rust SDKs",
        "Complete surface: harness, sandbox, shell, evals, decider, stash, voice",
        "Provider-agnostic: Bedrock, Gemini Live, OpenAI Realtime, and more",
        "Deploys on AWS, Google Cloud, or locally",
      ],
      cons: [
        "Toolkit breadth means a learning curve across its subprojects",
        "Runtime costs still come from the cloud services you deploy onto",
      ],
      alternatives: ["bedrock-agentcore", "agno", "crewai", "langchain"],
      pricingChecked: true,
    },
  },
];

// ── Verified feature patches for 4 existing listings with empty feature rows ──
// Specs sourced from each tool's own listing plus canonical vendor pages re-checked 2026-12-09.
export const FEATURE_PATCHES = {
  "haiku-5-5": {
    "Context Window": "Undisclosed (tiered pricing above 100K tokens)",
    Parameters: "Undisclosed",
    Modality: "Text, image, vision input",
    Licensing: "Proprietary (API)",
    "API Availability": "Anthropic API, Amazon Bedrock",
    "Local Deployment": "No",
  },
  "kimi-k3-1-pro": {
    "Context Window": "Multi-million token context",
    Parameters: "Undisclosed (MoE)",
    Modality: "Text, code",
    Licensing: "Open weights (announced)",
    "API Availability": "Kimi platform API",
    "Local Deployment": "Weights planned for public release",
  },
  "deepseek-v4-1-flash": {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed (MoE)",
    Modality: "Text, code; API web search and fetch",
    Licensing: "Open weights",
    "API Availability": "DeepSeek API",
    "Local Deployment": "Weights on Hugging Face",
  },
  "minimax-m3-1-flash": {
    "Context Window": "Undisclosed",
    Parameters: "Undisclosed (MoE)",
    Modality: "Multimodal input",
    Licensing: "Open weights",
    "API Availability": "MiniMax API platform",
    "Local Deployment": "Weights on Hugging Face",
  },
};

// ── D1 statement generation (same shape as sync-agent-infra-d1.ts) ──
export function generateD1Statements() {
  const statements: { deleteSql: string; deleteParam: string; insertSql: string; insertParams: unknown[] }[] = [];

  for (const tool of TOOLS_X_OCT2026) {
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


