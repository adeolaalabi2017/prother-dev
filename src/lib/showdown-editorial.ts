/**
 * Editorial copy for the priority pairwise "VS" showdowns (SEO deepening,
 * Dec 2026). Each entry is unique prose grounded in the tools' verified
 * listing data (pricing strings, feature claims, and pros/cons live in the
 * directory; nothing here invents numbers or benchmarks). Slugs use the
 * sorted-pair ordering that /compare/[category] canonicalizes.
 *
 * AGENTS.md typography: zero em-dashes or en-dashes in any string below.
 */

export type ShowdownFaq = { q: string; a: string };

export type ShowdownEditorial = {
  /** Canonical sorted slug, e.g. "chatgpt-vs-claude". */
  slug: string;
  /** Tool slugs in the canonical order used by firstWins/chooseFirst. */
  firstToolSlug: string;
  secondToolSlug: string;
  /** 2-3 sentences answering the query in the first screen. */
  verdict: string;
  /** One paragraph: where the first listed tool genuinely wins. */
  firstWins: string;
  /** One paragraph: where the second listed tool genuinely wins. */
  secondWins: string;
  /** Decision rules for picking the first tool. */
  chooseFirst: string[];
  /** Decision rules for picking the second tool. */
  chooseSecond: string[];
  /** 4 honest questions searchers actually ask. */
  faq: ShowdownFaq[];
  /** Canonical VS slugs to cross-link. */
  related: string[];
  /** One honest sourcing line: what was checked against what. */
  note: string;
};

const ENTRIES: ShowdownEditorial[] = [
  {
    slug: "chatgpt-vs-claude",
    firstToolSlug: "chatgpt",
    secondToolSlug: "claude",
    note:
      "About this comparison: both paid tiers are listed at $20 per month on each tool's verified Prother listing, and every feature claim above comes from those listings. Where a claim depends on plan tier, the page says so instead of averaging.",
    verdict:
      "These two cover different jobs, and both cost $20 per month on their paid tiers. ChatGPT is the broad general assistant with the widest feature set and ecosystem. Claude is built for deep work over long documents and codebases. Pick ChatGPT for everyday range and integrations; pick Claude when the work itself is long-form writing, reading, or code reasoning.",
    firstWins:
      "ChatGPT wins on breadth. It handles voice, vision, file uploads, image generation, and browsing in one product, and the GPT Store plus the Google Drive and Microsoft 365 integrations make it the default assistant for mixed daily work. Its Python-backed file analysis turns uploaded spreadsheets and reports into summaries and charts you can re-run, and the free tier stays genuinely useful for casual questions.",
    secondWins:
      "Claude wins on sustained, context-heavy work. A single session can reason over roughly 200,000 tokens of documents or code without manual chunking, Artifacts render live previews of the code or app it writes, and Projects hold files and standing instructions so recurring work starts with the right context. Writing quality and instruction following are consistently strong, and refusals tend to explain themselves rather than stonewall.",
    chooseFirst: [
      "You want one assistant for everything: voice, images, files, and browsing",
      "Your work leans on custom GPTs, plugins, or Drive and Microsoft 365 grounding",
      "You analyze spreadsheets and reports and want a Python runtime included",
      "You are a casual user and want the most useful free tier",
    ],
    chooseSecond: [
      "Your day is long documents, whole-codebase reasoning, or long-form drafts",
      "Writing quality and holding instructions across thousands of words matter most",
      "You want Artifacts previews and Projects as a real workspace, not just chat",
      "You value refusals that explain themselves and Model Context Protocol integrations",
    ],
    faq: [
      {
        q: "Which one is cheaper?",
        a: "The paid tiers are the same at $20 per month. The difference is how limits behave: ChatGPT rate-limits its strongest models on free and Plus, while Claude's usage limits can interrupt long sessions on Pro, and its heaviest limits sit on Max plans at $100 to $200 per month.",
      },
      {
        q: "Which is better for coding?",
        a: "Claude has the edge on long-context work: it can reason over an entire codebase in one session and its Artifacts show live results. ChatGPT is the better everyday assistant for quick questions, debugging snippets, and explaining errors. Both are worth running on your actual codebase before you commit.",
      },
      {
        q: "What happens to my data?",
        a: "ChatGPT chats can be used for training unless you opt out or move to Team plans. Claude offers longer retention controls and explains refusals rather than silently filtering. Check each provider's current policy before pasting anything sensitive, because both have changed their terms over time.",
      },
      {
        q: "How do they handle my own files?",
        a: "Both take uploads. ChatGPT pairs file uploads with a Python runtime, so a spreadsheet becomes a followable analysis with charts, and it connects to Google Drive and Microsoft 365. Claude folds files into Projects so standing context persists across sessions, and its roughly 200,000-token window reads a long report whole instead of in slices.",
      },
    ],
    related: [
      "chatgpt-vs-gemini",
      "claude-vs-gemini",
      "chatgpt-vs-deepseek",
      "claude-vs-deepseek",
    ],
  },
  {
    slug: "chatgpt-vs-perplexity",
    firstToolSlug: "chatgpt",
    secondToolSlug: "perplexity",
    note:
      'About this comparison: the $20-per-month Pro pricing for both tools was checked against their verified listings, and the citation behavior described for Perplexity is stated in its listing rather than inferred. Free-tier generosity differs between the two and is not ranked here.',
    verdict:
      "These two are built for different jobs, and the paid tiers both cost $20 per month. ChatGPT is a do-everything assistant that creates things: drafts, code, images, and file analysis. Perplexity is an answer engine: it searches the live web and cites a numbered source for every claim. Use Perplexity to find and verify, ChatGPT to produce and build.",
    firstWins:
      "ChatGPT wins on production. It drafts and edits documents, writes and debugs code, analyzes uploaded files with a Python runtime, generates images, and holds voice conversations. The GPT Store and the Drive and Microsoft 365 integrations turn it into a workspace, which is work Perplexity does not attempt.",
    secondWins:
      "Perplexity wins on research you need to trust. Every response ships with inline citations you can click through, focus modes constrain answers to academic papers, forums, YouTube, or news, and Deep Research compiles structured multi-source reports. For orientation on an unfamiliar question, it replaces an hour of link-hunting with one checkable answer.",
    chooseFirst: [
      "Your main output is created content: writing, code, images, or plans",
      "You upload files and want summaries, charts, and Python-backed analysis",
      "You want voice, memory, and custom assistants in one product",
      "You rely on integrations with Google Drive or Microsoft 365",
    ],
    chooseSecond: [
      "You need answers with sources you can verify yourself",
      "Your research is scoped: academic papers, forums, news, or video only",
      "You want fast synthesis across many sources instead of manual link-hunting",
      "Your questions are factual and current, and the free tier covers them",
    ],
    faq: [
      {
        q: "Can Perplexity replace ChatGPT?",
        a: "Not fully. Perplexity's own trade-off is that long-form writing and coding workflows are stronger in full chat assistants. It is the better research front end, but it will not draft your landing page or refactor your component tree the way ChatGPT will.",
      },
      {
        q: "Are the citations always accurate?",
        a: "No. Citations make answers checkable, not correct: Perplexity can misread a source or miss paywalled and non-English material. Treat every answer as a lead, click the sources for anything that matters, and the tool does exactly what it promises.",
      },
      {
        q: "Is the $20 Pro plan worth it?",
        a: "It unlocks stronger model choices, higher usage limits, and file uploads. If your questions are occasional and general, the free tier is genuinely useful and you can stay there. Upgrade when you hit limits during real research sessions, not before.",
      },
      {
        q: "Which handles long documents better?",
        a: "It splits by the job: ChatGPT is the stronger editor for producing and reworking long text (Canvas exists for exactly that), while Perplexity is the better tool for researching and summarizing documents through Deep Research and its file features. Draft in one, verify sources in the other.",
      },
    ],
    related: ["chatgpt-vs-claude", "chatgpt-vs-deepseek", "chatgpt-vs-gemini"],
  },
  {
    slug: "chatgpt-vs-deepseek",
    firstToolSlug: "chatgpt",
    secondToolSlug: "deepseek",
    note:
      "About this comparison: ChatGPT's $20-per-month entry and DeepSeek's free-plus-API-usage pricing come from their verified listings, as do the claims about open weights and permissive licensing. Benchmark statements follow the listing's own sourcing; no new tests were run for this page.",
    verdict:
      "This is a product versus a model family. ChatGPT is OpenAI's polished consumer assistant. DeepSeek sells frontier open-weights models (DeepSeek-V3 and DeepSeek-R1) with unusually low API pricing and permissive licensing for self-hosting. Use ChatGPT as your daily assistant; use DeepSeek when you are building on the API and cost or private hosting is the constraint.",
    firstWins:
      "ChatGPT wins on the finished product: voice, vision, files, image generation, browsing, memory, and the GPT Store, all in one account with the broadest integration ecosystem. For a person who wants answers and drafts without touching an API key, nothing here is a close call.",
    secondWins:
      "DeepSeek wins on cost and control. Its API pricing is a fraction of incumbent providers, prompt caching discounts cut repeated-token bills further, and the open weights can be deployed locally or in a private cloud under permissive licensing. Benchmark-leading reasoning and coding on R1 and V3 make it a serious engine for agents and pipelines where every token is billed.",
    chooseFirst: [
      "You want a daily assistant with voice, files, images, and memory",
      "You prefer a mature product over wiring your own API access",
      "Your use is casual or conversational, not bulk programmatic",
      "The ecosystem (custom GPTs, integrations) matters to your workflow",
    ],
    chooseSecond: [
      "You build products on the API and token cost is a real line item",
      "Private or on-premise hosting of open weights is a requirement",
      "Your workload is reasoning-heavy: math, logic, code generation at scale",
      "You want transparent chain-of-thought output you can verify",
    ],
    faq: [
      {
        q: "Is DeepSeek really that much cheaper?",
        a: "Yes: list API pricing is a fraction of the incumbent providers and prompt caching discounts reduce repeated-token costs further. The known trade-off is capacity: official endpoints see periodic rate limiting during global traffic surges, so production workloads should plan retries.",
      },
      {
        q: "Can I run DeepSeek locally?",
        a: "The weights are open, but the full 671B mixture-of-experts model needs a multi-GPU setup; smaller or quantized variants are the realistic local path. That is the price of the open license: feasible, but an infrastructure project rather than a download.",
      },
      {
        q: "Which is better for coding?",
        a: "DeepSeek's models are benchmark-strong on code generation and refactoring, and near-commodity token costs make agent-style bulk runs economical. ChatGPT is the better interactive partner for everyday debugging and explanation. Serious teams often do both: DeepSeek for volume, ChatGPT for conversation.",
      },
      {
        q: "Do the models actually match OpenAI's on capability?",
        a: "On reasoning, mathematics, and software engineering benchmarks, DeepSeek's V3 and R1 match or exceed proprietary frontier models. Capability is not the deciding factor here: it is delivery. ChatGPT wraps similar power in a polished product; DeepSeek hands you the same class of capability as an API and open weights, with the integration work that implies.",
      },
    ],
    related: ["chatgpt-vs-claude", "claude-vs-deepseek", "chatgpt-vs-gemini"],
  },
  {
    slug: "aider-vs-cline",
    firstToolSlug: "aider",
    secondToolSlug: "cline",
    note:
      "About this comparison: both tools are listed as free and open source with bring-your-own-key model access, verified on their Prother listings. The token-consumption caveat is quoted from each listing's own cons rather than measured here.",
    verdict:
      "Both are free, open-source AI coding agents where you bring your own model key, and the real difference is where they live. Aider is a terminal tool that edits code directly in your git repository and commits every change. Cline is a VS Code extension that works as an autonomous agent with step-by-step approvals. Pick by environment: terminal-and-git flow versus in-editor GUI.",
    firstWins:
      "Aider wins for git-native work. It creates clear, descriptive commits for every change, produces standard diffs you can review with your normal workflow, and runs in any terminal without locking you to an editor. Its multi-file editing is benchmark-proven with Claude 3.5 Sonnet, and there is no telemetry or subscription anywhere in it.",
    secondWins:
      "Cline wins for in-editor autonomy with guardrails. As a VS Code extension it reads your project structure, writes and edits files, runs terminal commands, and even launches local browser tests, while you approve each file write and command through its permission checkpoints. Model flexibility is broad: OpenRouter, Anthropic, OpenAI, or local Ollama endpoints all work.",
    chooseFirst: [
      "You already live in the terminal and treat git as your review surface",
      "Editor-agnostic tooling matters (vim, Neovim, or remote SSH sessions)",
      "You want every AI change as a clean, reviewable commit by default",
      "You dislike IDE-bound assistants and telemetry entirely",
    ],
    chooseSecond: [
      "You work in VS Code and want the agent visible beside your editor",
      "You want to approve file writes and shell commands step by step",
      "Your tasks need browser-based verification, not just code edits",
      "You want one agent that can swap model providers including local Ollama",
    ],
    faq: [
      {
        q: "What does each actually cost?",
        a: "Both tools are free and open source. You pay your model provider's API tokens (BYOK on both). Token consumption can escalate during complex multi-file refactoring on either tool, so watch your provider's usage dashboard on the first long run.",
      },
      {
        q: "Which is more token-efficient?",
        a: "There is no fixed answer: it depends on task size and model choice. Aider's repo-map approach can be lean on multi-file edits; Cline's step-by-step approvals let you cut a wasteful run early. Try the same task on both with the same model before you standardize.",
      },
      {
        q: "Can I use the same API key with both?",
        a: "Yes. Both are bring-your-own-key against the same major providers (Anthropic, OpenAI, OpenRouter, local models), so one key covers both. That also makes an Aider-to-Cline (or back) switch a five-minute experiment rather than a migration.",
      },
      {
        q: "Do they work outside VS Code?",
        a: "Aider does: it is a terminal tool, so it runs over SSH, in Neovim or Vim workflows, and anywhere a terminal exists. Cline is a VS Code extension, so its approval flow and browser tests assume the editor. If your work happens on remote servers or outside IDEs, that alone decides this comparison.",
      },
    ],
    related: [
      "aider-vs-cursor",
      "cline-vs-cursor",
      "aider-vs-windsurf",
      "cursor-vs-windsurf",
    ],
  },
  {
    slug: "deepseek-harness-vs-lm-studio",
    firstToolSlug: "deepseek-harness",
    secondToolSlug: "lm-studio",
    note:
      'About this comparison: both tools are listed at no cost on their verified Prother listings; the LM Studio commercial-license requirement is stated in its listing. Integration claims describe what each listing documents, not tested combinations.',
    verdict:
      "These two are not competitors: they cover different stages of a local-AI workflow. LM Studio is a desktop app for discovering, downloading, and running open LLMs locally, with a built-in OpenAI-compatible server. DeepSeek Harness is an evaluation framework that benchmarks DeepSeek model checkpoints before they reach production. Many teams use both: LM Studio to explore and serve, the Harness to verify.",
    firstWins:
      "LM Studio wins on hands-on usability. It browses GGUF models from Hugging Face with one-click downloads, runs quantized inference with GPU acceleration on Apple Silicon, NVIDIA, and AMD, and exposes a local OpenAI-compatible server at localhost:1234 that agents and extensions can point at. Everything stays offline, which is the whole point when code or data cannot leave the machine.",
    secondWins:
      "DeepSeek Harness wins on engineering rigor. It ships standardized evaluation suites for math reasoning, code generation, context-window fidelity, and multi-turn instruction following, integrates directly with the DeepSeek API and local Ollama or vLLM endpoints, and produces detailed HTML and JSON reports. That turns model upgrades into a repeatable regression gate instead of a vibe check.",
    chooseFirst: [
      "You want to run and explore open models locally with minimal setup",
      "Privacy is the requirement: no code or data sent to any cloud provider",
      "You need a local API endpoint to develop and test agents against",
      "You prefer a GUI over writing evaluation scripts",
    ],
    chooseSecond: [
      "You deploy DeepSeek models and need regression testing before release",
      "You want standardized suites, not ad-hoc prompts, for benchmarking",
      "Latency and accuracy metrics must land in reports your team can review",
      "Your evaluation targets run through Ollama or vLLM endpoints",
    ],
    faq: [
      {
        q: "Do these tools compete with each other?",
        a: "No. LM Studio serves and explores models on your desktop; DeepSeek Harness evaluates checkpoints against standardized suites. A typical pipeline downloads a candidate model, serves it locally, and runs the Harness suites against it before it ships.",
      },
      {
        q: "Can DeepSeek Harness evaluate a model served by LM Studio?",
        a: "The Harness documents the DeepSeek API and Ollama or vLLM endpoints as its targets. LM Studio's server is OpenAI-compatible, so an integration is plausible, but it is not the documented path: check the Harness endpoint configuration before relying on it.",
      },
      {
        q: "What do they cost?",
        a: "Both are free to download and use. The one license note: LM Studio's commercial usage requires a business license, so read its terms if you deploy it as part of a paid product. The Harness is fully open source.",
      },
      {
        q: "Which one should a solo developer start with?",
        a: "LM Studio, almost always. It is a download, a click, and you are running models locally with a usable API endpoint. DeepSeek Harness earns its setup cost only when you ship DeepSeek checkpoints and need repeatable regression suites; without that workflow it is machinery without a job.",
      },
    ],
    related: ["lm-studio-vs-ollama", "ollama-vs-vllm"],
  },
];

const BY_SLUG = new Map(ENTRIES.map((e) => [e.slug, e]));

/**
 * Editorial lookup for a VS pair, order-independent. Returns the entry for
 * the canonical (sorted) slug, or null when the pair has no editorial yet.
 */
export function showdownEditorialFor(
  toolASlug: string,
  toolBSlug: string,
): ShowdownEditorial | null {
  const canonical = [toolASlug, toolBSlug].sort().join("-vs-");
  return BY_SLUG.get(canonical) ?? null;
}
