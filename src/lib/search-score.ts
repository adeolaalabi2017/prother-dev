/**
 * Shared relevance scoring for the Prother tool search, extracted from
 * src/lib/d1/queries2.ts so the server search (build-time pre-render) and
 * the client-side search over public/data/index.json rank identically.
 *
 * Pure string functions only: safe in the browser bundle and in Node.
 */

/** Lowercase, split on anything that is not alnum/+/#, dedupe. */
export function tokenize(q: string): string[] {
  return Array.from(
    new Set(
      q
        .toLowerCase()
        .split(/[^a-z0-9+#.]+/)
        .filter((t) => t.length > 0),
    ),
  );
}

export function stem(token: string): string {
  if (token.length < 5) return token;
  const stripped = token.replace(/(ing|ed|es|s)$/, "");
  return stripped.length >= 3 ? stripped : token;
}

function hitsField(token: string, field: string | null | undefined): boolean {
  if (!field) return false;
  const f = field.toLowerCase();
  if (f.includes(token)) return true;
  const s = stem(token);
  return s !== token && f.includes(s);
}

/** AND semantics: every token must hit at least one field. */
export function matchTokens(
  fields: (string | null | undefined)[],
  tokens: string[],
): boolean {
  if (tokens.length === 0) return false;
  return tokens.every((tok) => fields.some((f) => hitsField(tok, f)));
}

function scoreVariant(
  v: string,
  name: string,
  tagline: string,
  tags: string,
  description: string,
): number {
  if (name.startsWith(v)) return 100;
  if (name.includes(v)) return 80;
  if (tagline.includes(v)) return 55;
  if (tags.includes(v)) return 40;
  if (description.includes(v)) return 25;
  return 0;
}

/**
 * Sum of best per-token scores. A token that matches nothing still adds 10
 * (all matchTokens fields passed, so the row is a hit; it just ranks lower).
 */
export function relevanceScore(
  tokens: string[],
  fields: { name: string; tagline: string; tags: string; description: string | null },
): number {
  const n = fields.name.toLowerCase();
  const tg = fields.tagline.toLowerCase();
  const tgs = fields.tags.toLowerCase();
  const d = (fields.description ?? "").toLowerCase();
  let sum = 0;
  for (const tok of tokens) {
    const s = stem(tok);
    const score = Math.max(
      scoreVariant(tok, n, tg, tgs, d),
      s !== tok ? scoreVariant(s, n, tg, tgs, d) : 0,
    );
    sum += score > 0 ? score : 10;
  }
  return sum;
}
