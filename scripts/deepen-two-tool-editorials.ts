/**
 * Deepen two priority tool listings' long descriptions (SEO, Dec 2026):
 * libraries-dev and prompt-library. Extends the existing Convex editorial
 * longDescription with honest, listing-grounded prose (no invented numbers),
 * through the same adminCrud.toolPatch pipeline the Admin Console uses.
 *
 * Idempotent: skips when the marker paragraph is already present.
 * AGENTS.md typography: zero em-dashes or en-dashes.
 */
import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";

const CONVEX_URL =
  process.env.NEXT_PUBLIC_CONVEX_URL ||
  "https://proper-kangaroo-372.convex.cloud";
const convex = new ConvexHttpClient(CONVEX_URL);

const MARKER = "How to get value out of it";

const ADDITIONS: Record<
  string,
  { legacyId: string; addition: string }
> = {
  "libraries-dev": {
    legacyId: "cmucrh2librariesdev0000001",
    addition: [
    `Who it is for: React developers building AI product surfaces who want the motion layer (thinking indicators, voice-reactive glows, animated borders) without hiring motion design or wiring animation dependencies. It is a fit when the interface itself is the product: agent chat UIs, voice assistants, and dashboards where state changes need to feel alive.`,
    `${MARKER}: pick the package that matches the feedback loop you are building, install it through the agent skill in Claude Code or Cursor so the setup lands in your codebase directly, and compose the components with your own Tailwind tokens. Everything is React 18+ and zero-dependency under MIT, so it drops into an existing component library without a runtime tax.`,
    `Where it is not the answer: it is specialized around visual motion effects, not forms, tables, or layout primitives. Pair it with a standard component library for structure and treat Libraries.dev as the polish layer on top. The full listing below covers each package's scope.`,
  ].join("\n\n"),
  },
  "prompt-library": {
    legacyId: "cmucrh2promptlib0000000001",
    addition: [
    `Who it is for: vibe coders working in Cursor, v0, Claude Code, or Lovable who keep getting generic AI output and want structural control instead. If your generated screens look like everyone else's generated screens, the fix is usually the prompt, not the model, and that is exactly what this library supplies.`,
    `${MARKER}: copy the structural prompt for the screen you need (hero, pricing matrix, bento grid, auth flow), paste it into your AI builder, and attach your own design screenshots or tokens so the assistant assembles with your look rather than its defaults. The prompts fix layout geometry and hierarchy while leaving the visual identity to you.`,
    `Where it is not the answer: it is frontend-only. There is nothing here for backend logic, data modeling, or API design, and the prompts require an active AI coding tool to assemble anything. Treat it as a head start on structure, not a component source. All 90+ prompts across 15 categories are free to copy.`,
  ].join("\n\n"),
  },
};

async function main() {
  for (const [slug, { legacyId, addition }] of Object.entries(ADDITIONS)) {
    const doc = (await convex.query(api.import.byLegacy, {
      table: "tools",
      legacyId,
    })) as any;
    if (!doc) throw new Error(`legacy doc not found for ${slug}`);
    const existing: string = doc.longDescription ?? "";
    if (existing.includes(MARKER)) {
      console.log(`[skip] ${slug}: editorial deepening already applied`);
      continue;
    }
    if (existing.includes("\u2014") || existing.includes("\u2013")) {
      throw new Error(`existing longDescription has banned dashes: ${slug}`);
    }
    const merged = existing
      ? `${existing.trimEnd()}\n\n${addition}`
      : addition;
    await convex.mutation(api.adminCrud.toolPatch, {
      toolLegacyId: legacyId,
      data: {},
      editorial: {
        longDescription: merged,
      },
      nowMs: Date.now(),
    } as any);
    console.log(
      `[ok] ${slug}: longDescription ${existing.length} -> ${merged.length} chars`,
    );
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
