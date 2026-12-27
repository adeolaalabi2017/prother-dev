-- Update Gemini 4 Carbon and Argon pricing against Google's live pricing page (Dec 27, 2026)
-- Source: https://ai.google.dev/gemini-api/docs/pricing
UPDATE tools
SET starting_price = '$4 per million input tokens',
    pricing_note = 'Standard Gemini API paid tier (verified Dec 27, 2026 at ai.google.dev/gemini-api/docs/pricing): $4.00 input / $0.20 cached input / $20.00 output (including thinking tokens) per 1M tokens. Implicit caching only (explicit caching is not supported). No free tier. Supersedes the earlier $2/$10 announced introductory tier.',
    long_description = 'Gemini 4 Carbon, announced October 28, 2026, is Google''s strongest model with state-of-the-art cybersecurity and long-horizon capabilities. It ranks #1 on the recently updated v5.0 of the Artificial Analysis Intelligence Index at 59, and leads the cybersecurity defense lifecycle with SEC-bench Pro at 88.2% for finding vulnerabilities, ExploitGym at 54.8% for exploitation, and CWE-bench at 71.0% for patching.

Built for sustained agentic workflows, Google''s internal teams have seen Carbon run for days to persist through dead ends on complex, multi-step engineering tasks like root-causing and patching subtle bugs across large codebases and low-level systems. On web development it jumps +89 elo points to #4 (1768) on WebDev Arena.

The rollout is deliberately gated: Google is engaging the U.S. government''s voluntary process for pre-release model testing, making Carbon available first to a subset of cyber defenders and gradually to additional trusted partners through the Fairwind Program before general availability. As of Dec 27, 2026, Google''s live Gemini API pricing page lists gemini-4-carbon at $4.00 input, $0.20 cached input (implicit caching only), and $20.00 output (including thinking tokens) per 1M tokens, with no free tier.',
    pros_json = '["#1 on the Artificial Analysis Intelligence Index v5.0 at 59","State-of-the-art cybersecurity scores across detection, exploitation, and patching","Runs for days on long-horizon engineering work per Google''s internal teams","Published Gemini API pricing: $4.00 input / $0.20 cached / $20.00 output per 1M tokens"]',
    cons_json = '["No free tier on the Gemini API; implicit caching only (explicit caching not supported)","Pre-release: phased access through the Fairwind Program, not generally available yet","Frontier cyber defense capability concentrates power in vetted partners only at launch"]',
    pricing_checked_at = 1798406940000,
    content_updated_at = 1798406940000
WHERE slug = 'gemini-4-carbon';

UPDATE tools
SET tagline = 'Google''s frontier model for complex coding, analysis, and agentic work (availability unconfirmed Dec 27, 2026)',
    description = 'Gemini 4 Argon is Google''s frontier model for coding, finance, legal, science, and security, launched in October 2026. As of a Dec 27, 2026 check, it is no longer listed on Google''s live Gemini API pricing page and current availability is unconfirmed.',
    starting_price = 'Unconfirmed (unlisted Dec 27, 2026)',
    pricing_note = 'Dec 27, 2026 check: Gemini 4 Argon is no longer listed on Google''s live Gemini API pricing page (ai.google.dev/gemini-api/docs/pricing), so current pricing and availability are unconfirmed. The earlier $2 input / $10 output introductory tier claim is no longer verifiable from Google''s pricing table.',
    long_description = 'Gemini 4 Argon launched October 13, 2026 as Google''s frontier model for everyone, built to solve the hardest problems in engineering, business, and science. Google says teams use it for large codebase refactoring, optimizing business workflows across legal, finance, and science, finding and patching critical cybersecurity vulnerabilities, and novel research in quantum computing, nuclear fusion, and life sciences.

The launch blog documents concrete autonomous results: running overnight inside Antigravity, Argon surfaced optimizations that cut the google/adk-python framework''s in-memory session prep time by 40% in long sessions and sped up cold imports by 21%.

At launch in October 2026, Google announced introductory pricing of $2 input / $10 output per 1M tokens with cached input at 95% off. As of a Dec 27, 2026 check, Gemini 4 Argon is no longer listed on Google''s live Gemini API pricing page (ai.google.dev/gemini-api/docs/pricing), so that introductory rate and current API availability are unconfirmed.',
    pros_json = '["Frontier coding, business, security, and science model launched October 2026","Documented autonomous engineering results inside Antigravity","Works across coding, business, security, and science domains"]',
    cons_json = '["No longer listed on Google''s live Gemini API pricing page as of Dec 27, 2026; pricing and availability unconfirmed","Google has not published parameter count or context window","The stronger Gemini 4 Carbon variant is pre-release and access-gated"]',
    pricing_checked_at = 1798406940000,
    content_updated_at = 1798406940000
WHERE slug = 'gemini-4-argon';
