-- Fix December 2026 post Gemini 4 Carbon/Argon pricing and include Crystal (21 December listings)
UPDATE posts
SET body = 'We added 20 tools to Prother in December''s launch round, and [Crystal](/tools/crystal) joined on December 29 as the 21st December listing. It was the busiest month the directory has had so far. Most of the action landed in places that actually change what you''ll pay or how you''ll wire things up next quarter: model pricing, image pipelines that now behave like layered design files, and agent runtimes you can run without crossing your fingers.

If you''re shopping for the best AI tools in December 2026, here''s how the releases shake out, with the vendor numbers checked directly where we could fetch them.

![Dec 2026 API prices: flagship output is $10 to $40 per 1M tokens; Nano Banana 3 runs $0.0336 to $0.3402 per image.](/journal/state-of-ai-tooling-december-2026/december-2026-api-pricing.png)
*December 2026 API token rates (left) and Nano Banana 3 per-image costs by resolution (right). Sources: OpenAI, Google, and Meta vendor pricing pages.*

## OpenAI, Google, and Meta traded flagship releases at flat prices

OpenAI shipped GPT-6.3 Astra right behind the GPT-6.2 pair (Astra and Sol), which meant plenty of teams were still mid-eval on 6.2 when the replacement showed up. On openai.com/api/pricing (fetched Dec 26, 2026), OpenAI pitches 6.3 Astra in a single line: "Our flagship model for your hardest projects."

What caught our eye is the price card: $8.00 per 1M input tokens, $0.40 cached, and $40.00 output, identical to GPT-6.2 Astra. You get the newer flagship as an upgrade at the old rate, with no price bump to stay current. (For most everyday work, we''d still start on GPT-6.2 Sol at $2/$10 and save Astra for jobs that actually earn the 4x bill.)

One caveat worth watching on OpenAI''s side: those rates only cover standard context up to 272K input tokens. Cross that line on Astra and long-context pricing kicks in ($16.00 input, $0.80 cached, $60.00 output). GPT-6.3 Astra supports Fast mode, not Ultrafast; GPT-6.2 Astra and Sol support Batch at 50%, Fast at 2x, and Ultrafast at 3x through February 28, 2027.

Google and Meta filled out the middle of the bracket. Gemini 4 Argon (coding and agentic work) and Gemini 4 Carbon (long-horizon and cybersecurity work) were announced with a $2 input / $10 output introductory tier. When we re-checked Google''s live Gemini API pricing page on Dec 27, 2026, Argon was no longer listed on the table at all, and Carbon was listed at $4.00 input / $0.20 cached / $20.00 output with no free tier. The directory listings now reflect that check: Carbon carries the live $4/$20 rates, and Argon is marked unconfirmed pending availability. Meta, meanwhile, put its first closed frontier model, Muse Wonder (`muse-wonder-1.0`), at $4.00 / $0.20 / $20.00 on the Meta Model API (with Muse Wonder Full kept subscription-only inside Muse Code).

| Model | Vendor | Context | Input ($/1M) | Cached ($/1M) | Output ($/1M) | Source / notes |
| --- | --- | --- | ---: | ---: | ---: | --- |
| GPT-6.3 Astra | OpenAI | 1.05M (922K in) | $8.00 | $0.40 | $40.00 | openai.com/api/pricing (Dec 26). Long context (>272K in): $16 / $0.80 / $60. |
| GPT-6.2 Astra | OpenAI | 1.05M (922K in) | $8.00 | $0.40 | $40.00 | Same standard rate as 6.3 Astra. Batch 50%, Fast 2x, Ultrafast 3x thru Feb 28, 2027. |
| GPT-6.2 Sol | OpenAI | 1.05M (922K in) | $2.00 | $0.10 | $10.00 | developers.openai.com (Dec 27). 30-min cache writes are $2.50/1M. |
| Gemini 4 Carbon | Google | Up to 1M decode | $4.00 | $0.20 | $20.00 | ai.google.dev/gemini-api/docs/pricing (Dec 27). Implicit caching only; no free tier. Matches the directory listing. |
| Gemini 4 Argon | Google | Undisclosed | Unconfirmed | Unconfirmed | Unconfirmed | Announced at $2 / $10 intro with cached input 95% off; not listed on Google''s Dec 27 pricing table, and the directory marks pricing unconfirmed. |
| Muse Wonder 1.0 | Meta | 1M | $4.00 | $0.20 | $20.00 | dev.meta.ai/models/muse-wonder (Dec 27). Wonder Full is Muse Code sub only. |
| Muse Ember 1.1 | Meta | 1M (512K out) | $0.07 | $0.002 | $0.35 | dev.meta.ai/models/muse-ember (Dec 26 & 27). Built for cheap subagent calls. |

Once cached reads sit at $0.10 to $0.40 per million (or a fifth of a cent on Ember 1.1), how often your agent loop busts the prompt cache starts to matter almost as much as which model sits at the top of your config.

## Nano Banana 3 turned image editing into a layer workflow

The December release we kept coming back to wasn''t a chat model at all. Google calls Nano Banana 3 "our best and most precise image model yet. Bring an idea to life, then edit and transform any piece of it." (source: deepmind.google/models/nano-banana, fetched Dec 26, 2026).

Look at what it ships natively: alpha transparency, layer decomposition, object segmentation, and output up to 8K. That''s the same mental model designers already live in. Tasks that used to bounce between a generator, a background remover, and an upscaler can now collapse into one API call, which is great news if you run a marketplace catalog or crank out ad variants every week.

On the Gemini API paid tier (no free tier), image output runs $30.00 per 1M tokens. Text, image, and video inputs cost $1.50 per 1M tokens, and any text or thinking output costs $7.50 per 1M. Google''s pricing page converts the image output rate directly into per-image costs (fetched Dec 26 and re-checked Dec 27, 2026):

| Resolution | Standard price / image | Relative to 1K | Notes |
| --- | ---: | ---: | --- |
| 1K | $0.0336 | 1.0x | Listed as ~$0.034/image in our directory |
| 2K | $0.0504 | 1.5x | Paid tier only |
| 4K | $0.113 | 3.4x | Paid tier only |
| 8K | $0.3402 | 10.1x | Top resolution advertised on model page |

Notice the curve. Jumping from 1K to 2K barely moves the bill (50% more), while going all the way to 8K costs more than ten times a 1K frame. If you enable Google Web and Image Search grounding, you get 5,000 free requests a month shared across Gemini 3 and newer models, then $14 per 1,000 requests (capped at 1,500 a day).

## Agent platforms stopped looking like weekend demos

Frameworks were the story in 2025. This month, the harder choice moved down a layer to who runs your agent''s runtime, permissions, and logs. Three December additions cover pretty different bets:

| Platform | License | Where it runs | Pricing | Models supported | Channels & SDKs |
| --- | --- | --- | --- | --- | --- |
| Agenta | MIT (open source) | Self-host (Docker Compose, Kubernetes beta) or Agenta Cloud (US/EU) | Free self-hosted. Cloud free Hobby (75 credits/day, up to 10 days/mo); Starter $29/mo, Business $299/mo (unlimited users, extra credits $10/1,000) | Existing ChatGPT or Claude sub, API keys (OpenAI, Anthropic, Gemini, xAI, OpenRouter), OpenAI-compatible, Ollama | Slack, Teams, Discord, WhatsApp, Telegram, web widget; 1,000+ apps & MCP gateway; REST API + `pip install agenta` |
| Amazon Bedrock AgentCore | Proprietary service (CLI `@aws/agentcore` is open source) | Managed serverless AWS runtime, plus a local emulator for testing | Usage-based across Runtime, Gateway, Memory, and related services | Bedrock models, plus any external model via Gateway | AgentCore CLI 1.0 GA, SDKs, CDK constructs |
| Strands Agents | Open source | AgentCore Runtime, SageMaker, Lambda, EKS, Google Cloud, or locally (Strands Box sandbox) | Free open source (you pay for the compute underneath) | Any provider: Bedrock, Gemini Live, OpenAI Realtime | TypeScript, Python, and Rust SDKs; harness, sandbox, evals, voice |

Agenta (added Dec 19, re-checked Dec 26) is the pragmatic pick if you''d rather build an agent by chatting with it, share it with teammates, and host it yourself. Bedrock AgentCore hitting CLI 1.0 GA is AWS signaling it wants agent ops to feel like ordinary cloud plumbing. Strands sits closer to the toolkit layer if you want to assemble your own harness across languages.

Off to the side, Cloudflare Clef deserves a mention. It''s an open-weights 27B model that returns typed answers with calibrated probabilities instead of a chatty paragraph. Nice thing to put in front of a workflow when all you really want is a structured decision and a confidence bar.

## Voice, embeddings, and local hardware

A few quieter releases filled out the edges of the stack:

- Amazon Nova 2.5 Sonic pushed real-time speech-to-speech agents forward on Bedrock, with stronger reasoning and tool calling in the loop (usage-based pricing).
- EmbeddingGemma 2 packed text, code, image, video, and audio embeddings into one 740M model under Apache 2.0, small enough to live right on a device.
- DeepMind''s Genie 4 entered research preview for real-time interactive simulation with native audio. We''re listing it as a research preview because that''s what it is: there''s no public API or product to buy yet.
- For offline or constrained hardware (kiosks, factories, field kits), LFM3 brought a 2B-class multimodal family (~1 GB at 4-bit, 256K context on the text variant), and NVIDIA shipped Nemotron 3.5 Super VL, an open 120B vision-language model for document and chart heavy agents.

## What we''d actually pick this month

If you just want a short list for December 2026:

Start with GPT-6.2 Sol ($2/$10) or check whether Gemini 4 Carbon at $4/$20 beats it for your eval set. Move up to GPT-6.3 Astra only when a task genuinely fails on Sol, because you''re paying four times the rate for the escalation.

For repetitive subagent work, Muse Ember 1.1 at $0.07 input, $0.002 cached, and $0.35 output with a 1M context window is hard to beat on cost right now.

For image editing pipelines, test Nano Banana 3 at 1K or 2K first. Under four cents a frame at 1K with native transparency saves a lot of glue code, as long as you don''t casually turn on 8K for batch runs.

And for agent infrastructure, pick Agenta if you want MIT open source and chat-facing channels out of the box, Bedrock AgentCore if your team already lives in AWS, or Strands Agents if you''re building your own runtime and want Python, TypeScript, or Rust SDKs.

All 21 December tools are live on prother.dev with their feature tables and honest pricing labels.

---

## Editorial and verification notes (Dec 26 to 29, 2026)

- GPT-6.3 Astra and GPT-6.2 Astra rates ($8.00 / $0.40 / $40.00; >272K in $16 / $0.80 / $60): openai.com/api/pricing (fetched Dec 26) and Prother directory listings.
- GPT-6.2 Sol rates ($2.00 / $0.10 / $10.00; 30-min cache write $2.50): developers.openai.com/api/docs/models/gpt-6.2-sol (fetched Dec 27).
- Nano Banana 3 features and billing ($30.00/1M image output; $1.50/1M input; $7.50/1M text/thinking; $0.0336 1K, $0.0504 2K, $0.113 4K, $0.3402 8K; search grounding 5,000 free/mo then $14/1,000): ai.google.dev/gemini-api/docs/pricing (re-fetched Dec 27) and deepmind.google/models/nano-banana (fetched Dec 26).
- Gemini 4 Carbon and Argon: Google''s live pricing page (fetched Dec 27) lists `gemini-4-carbon` at $4.00 / $0.20 / $20.00 (implicit caching only, no free tier) and does not list `gemini-4-argon`. The Prother directory listings were updated on Dec 27 to match: Carbon carries the $4/$20 rates and Argon is marked unconfirmed (unlisted Dec 27, 2026).
- Crystal (added Dec 29): [Crystal](/tools/crystal), a free and open-source AI design tool under GNU AGPL v3, verified against crystal.design and github.com/crystal-inc/crystal; not part of the original 20-tool December launch round covered in the pricing sections above.
- Muse Wonder 1.0 ($4.00 / $0.20 / $20.00, 1M context): dev.meta.ai/models/muse-wonder (fetched Dec 27). Wonder Full is Muse Code subscription only.
- Muse Ember 1.1 ($0.07 / $0.002 / $0.35, 1M context): dev.meta.ai/models/muse-ember (fetched Dec 26 and Dec 27).
- Agenta (MIT, Docker Compose/Kubernetes beta, Cloud free Hobby / $29 Starter / $299 Business, channels, models, API/SDK): agenta.ai (re-fetched Dec 26) and Dec 19 verification against agenta.ai/pricing and github.com/Agenta-AI/agenta.
- Bedrock AgentCore, Strands Agents, Cloudflare Clef, Nova 2.5 Sonic, EmbeddingGemma 2, Genie 4, LFM3, Nemotron 3.5 Super VL: from December directory listings verified at listing time; not re-fetched Dec 26 to 27.',
    excerpt = 'A look at the 21 AI tools added to Prother in December 2026: flat flagship token pricing, Nano Banana 3 layered image costs, and production agent runtimes.',
    updated_at = 1798921417720
WHERE slug = 'state-of-ai-tooling-december-2026';

UPDATE posts
SET body = '*December 2026 update: this is the September 2026 edition. Read the latest [State of AI tooling: December 2026](/journal/state-of-ai-tooling-december-2026) for the 21 tools added in December and verified pricing checks.*

A quarterly read of the catalog and the conversation around it: what evaluators are searching for, what makers are shipping, and where the money is moving. The interesting signals this quarter are structural, not volume-based.

## Consolidation, not explosion

The tool count keeps rising; the *attention* is consolidating. In almost every category the top five listings now absorb the majority of outbound clicks, and the long tail is being priced out of relevance rather than out of existence. The "model wrapper with a pricing page" tier is disappearing: evaluators have learned to spot it in one screenshot, and the fifteen-minute evaluation checklist is doing to thin tools what review aggregates did to thin apps.

## Agent frameworks grew up

Automation & Workflow Orchestration has quietly become the ecosystem''s center of gravity. The tools that survived the year share a shape: durable state, human checkpoints, and honest failure modes. The conversation moved from "what can an agent do" to "what does an agent do when it fails", which is what maturity sounds like.

## Local models went mainstream

A year ago local inference was a hobbyist flex; now the Developer Frameworks & Infrastructure category treats it as table stakes. Privacy-sensitive buyers (legal, healthcare, finance) are the driver: the pitch "your data never leaves the building" now closes deals that cloud-only vendors used to win. Expect the local-versus-API tradeoff to be a standard comparison filter within the year.

## Voice cloning hits its compliance era

Voice moved from demo to deployment, and immediately collided with consent law. Watermarking, per-voice consent records, and cloning opt-out registries are becoming procurement requirements, not differentiators. The tools that treated this as a product feature early are the ones showing up on enterprise shortlists now.

## One number to remember

**Seven categories.** We rebuilt the directory''s taxonomy this month around the seven that describe how evaluators actually shop for AI: conversational, generative content, NLP, vision, data, automation, and developer infrastructure. When the shelves match how people think, discovery gets boring in the best way: you search, you compare, you get back to work.',
    updated_at = 1798921417720
WHERE slug = 'state-of-ai-tooling-ecosystem-2026';
