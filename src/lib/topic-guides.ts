/**
 * Editorial guides for programmatic topic hubs. Every claim is grounded in
 * the verified Prother tool listings (prices, licenses, features, and use
 * cases); nothing here invents benchmarks or vendor promises.
 *
 * Typography: zero em-dashes or en-dashes in any string in this file.
 */

import type { ContentSection, QuickAnswer } from "@/lib/seo-quick-wins";

export type TopicPick = {
  slug: string;
  name: string;
  label: string;
  note: string;
};

export type TopicGuide = {
  quickAnswer: QuickAnswer;
  picks?: TopicPick[];
  sections: ContentSection[];
};

export const TOPIC_GUIDES: Record<string, TopicGuide> = {
  coding: {
    quickAnswer: {
      heading: "What is the best AI coding assistant?",
      lead:
        "The best AI coding assistant depends on where you write code. Cursor and Windsurf are AI-first code editors, Claude Code and Aider are terminal coding agents, Roo Code and Continue add open-source assistance to VS Code and JetBrains, and Reason 1.0 or OpenHands handle larger autonomous tasks. Match the tool to your workflow, model budget, and how much autonomy you want.",
      points: [
        "Best AI code IDE for pair programming: Cursor (Hobby free; Pro $20/month) or Windsurf (free tier; Pro $15/month)",
        "Best terminal coding agent: Claude Code (usage-based) or Aider (free, open source, bring your own key)",
        "Best open-source editor extensions: Roo Code and Continue, both Apache 2.0 and bring-your-own-model",
        "Best autonomous GitHub agent: Reason 1.0 (usage-based) or OpenHands (MIT, self-hostable)",
        "Best free editor core: Zed, open source with built-in AI agent capabilities and multi-model support",
      ],
    },
    picks: [
      {
        slug: "cursor",
        name: "Cursor",
        label: "Best AI code IDE all-rounder",
        note: "AI-first VS Code fork with Composer multi-file edits; Hobby free, Pro $20/month.",
      },
      {
        slug: "claude-code",
        name: "Claude Code",
        label: "Best terminal coding agent",
        note: "Agentic CLI that edits codebases and runs commands; free CLI, usage billed at API rates or a Claude subscription.",
      },
      {
        slug: "roo-code",
        name: "Roo Code",
        label: "Best open-source VS Code agent",
        note: "Apache 2.0 multi-mode extension with bring-your-own-key and local Ollama or LM Studio support.",
      },
      {
        slug: "aider",
        name: "Aider",
        label: "Best git-native terminal pair programmer",
        note: "Free MIT CLI that edits directly in your repository and works in any terminal.",
      },
      {
        slug: "reason-1-0",
        name: "Reason 1.0",
        label: "Best autonomous GitHub agent",
        note: "Turns GitHub issues into pull requests with recordings, terminal logs, and tests; usage-based pricing.",
      },
      {
        slug: "windsurf",
        name: "Windsurf",
        label: "Best free tier AI IDE",
        note: "Free tier includes unlimited tab completions and 25 Cascade credits; Pro is $15/month.",
      },
    ],
    sections: [
      {
        heading: "AI coding assistant vs AI coding agent",
        paragraphs: [
          "An AI coding assistant helps inside the editor: autocomplete, chat, and multi-file edits while you stay in control. An AI coding agent takes a goal and works through it in steps, reading files, running terminal commands, editing code, and checking tests. The labels overlap because most tools now do both.",
          "On Prother, Cursor, Windsurf, Zed, and Antigravity are listed as AI code IDEs. Claude Code, Aider, Opencode, and Roo Code lean toward agentic workflows in the terminal or an editor extension. Devin, OpenHands, and Reason 1.0 position as autonomous software engineers that own a task from issue to pull request.",
        ],
        bullets: [
          "Choose an AI code IDE if you want completion, chat, and visual diffs beside your files",
          "Choose a terminal coding agent if you work over SSH, prefer git-native commits, or switch editors",
          "Choose an autonomous coding agent if you can describe a task in an issue and review a pull request later",
        ],
        links: [
          { href: "/tools/claude-code", anchor: "Claude Code" },
          { href: "/tools/cursor", anchor: "Cursor" },
          { href: "/tools/aider", anchor: "Aider" },
          { href: "/tools/roo-code", anchor: "Roo Code" },
        ],
      },
      {
        heading: "How to choose the best AI coding agent",
        paragraphs: [
          "Start with the environment you already use, then check the pricing model and how much autonomy you want. These decision rules come from the listings in this hub.",
        ],
        bullets: [
          "Editor fit: Cursor and Windsurf are full IDEs; Continue, Roo Code, and Qoder add assistant or agent modes to VS Code and JetBrains",
          "Pricing: Cursor Pro is $20 per month, Windsurf Pro is $15 per month, Aider and Zed are open source, and Claude Code bills usage at Anthropic API rates or through a Claude subscription",
          "Autonomy: assistants wait for prompts; agents such as Cascade, Claude Code, and Roo Code can run terminal commands and iterate on errors with guardrails",
          "Model flexibility: Roo Code, Continue, Aider, Opencode, and Zed support bring-your-own keys or local models through Ollama and LM Studio",
          "Parallel work: Emdash isolates coding agents in Git worktrees, Superset runs multi-agent workspaces in the cloud, and Cezarie orchestrates Claude Code and coding agents",
        ],
        links: [
          { href: "/compare/cursor-vs-windsurf", anchor: "Cursor vs Windsurf" },
          { href: "/compare/aider-vs-cline", anchor: "Aider vs Cline" },
          { href: "/compare/cursor-vs-zed", anchor: "Cursor vs Zed" },
          { href: "/compare/ollama-vs-vllm", anchor: "Ollama vs vLLM" },
        ],
      },
      {
        heading: "AI coding assistants by workflow",
        paragraphs: [
          "If you already know how you like to work, start with the matching group below. Each link opens a verified listing with current pricing, feature tables, and alternatives.",
        ],
        bullets: [
          "In the editor: Cursor and Windsurf for full AI IDEs; Continue and Roo Code for open-source extensions; Qoder for VS Code and JetBrains agent workflows",
          "In the terminal: Claude Code for an agentic CLI on Anthropic models; Aider for a git-native pair programmer; Opencode for an MIT-licensed agent with any OpenAI-compatible endpoint",
          "In the cloud: Replit for browser-based builds, Devin for a managed autonomous engineer, and Reason 1.0 or OpenHands for issue-to-pull-request work",
          "For teams: Emdash and Superset for parallel agents, Cezarie for always-on Claude Code orchestration, and Qoder for an IDE extension workflow",
        ],
        links: [
          { href: "/tools/continue", anchor: "Continue" },
          { href: "/tools/opencode", anchor: "Opencode" },
          { href: "/tools/reason-1-0", anchor: "Reason 1.0" },
          { href: "/tools/openhands", anchor: "OpenHands" },
          { href: "/tools/emdash", anchor: "Emdash" },
          { href: "/tools/superset", anchor: "Superset" },
        ],
      },
      {
        heading: "Frequently asked questions about AI coding tools",
        faqs: [
          {
            q: "What is an AI coder?",
            a: "An AI coder is a broad buyer term for tools that write, edit, or review code. It covers AI coding assistants such as Continue and Roo Code, AI code IDEs such as Cursor and Windsurf, and autonomous agents such as Devin and OpenHands.",
          },
          {
            q: "Are there free AI coding agents?",
            a: "Yes. Aider (MIT), Opencode (MIT), Roo Code (Apache 2.0), Continue (Apache 2.0), OpenHands (MIT), and Zed (open-source core) are free to use. With hosted providers you pay for model tokens, and Roo Code, Continue, Opencode, and Aider can connect to local models through Ollama or LM Studio.",
          },
          {
            q: "Which AI coding agent is best for beginners?",
            a: "Start with an editor-based assistant such as Cursor's Hobby tier, Windsurf's free tier, Continue, or Roo Code. You keep a visual diff beside the code, which makes it easier to learn how agents edit files before trying a terminal tool such as Claude Code or Aider.",
          },
          {
            q: "Do AI coding assistants work with my existing repository?",
            a: "Yes for the tools listed here: Cursor, Continue, Roo Code, Aider, Claude Code, and Opencode work inside existing projects and git workflows. Check each listing for IDE requirements: Cursor is a standalone editor, Continue and Qoder support VS Code and JetBrains, and Aider runs in any terminal.",
          },
        ],
      },
    ],
  },
};

export function getTopicGuide(slug: string): TopicGuide | undefined {
  return TOPIC_GUIDES[slug];
}
