/**
 * Build-time replacement for the retired /api/og route (next/og + satori).
 *
 * Generates 1200x630 PNG share cards into public/og/ with sharp (SVG in,
 * PNG out), keeping the route's visual language: ink black canvas, ember
 * orange accents, mono labels, top/bottom bars, chip rows.
 *
 *   public/og/site.png            branded site card
 *   public/og/tools/<slug>.png    every LIVE tool (status = 'live')
 *   public/og/posts/<slug>.png    every published post
 *   public/og/categories/<slug>.png  every category with tool count
 *
 * Logo policy (AGENTS.md): only the authentic local logo file under
 * public/logos/ is composited onto tool cards. When no local file exists
 * the card falls back to a text-only layout - never an emoji, gradient
 * tile, or synthetic mark.
 *
 * Run: bun run scripts/build-og-images.ts
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "og");

const { default: Database } = await import("better-sqlite3");
const sharp = (await import("sharp")).default;

// ── Palette (src/lib/og.ts tokens, alpha flattened for librsvg) ──────────
const C = {
  ink: "#0A0A0A",
  tile: "#141312",
  cream: "#F1EDE4",
  ember: "#FF6A00",
  emberDeep: "#C2410C",
  white: "#FFFFFF",
  white70: "#FFFFFFB3",
  white50: "#FFFFFF80",
  white35: "#FFFFFF59",
  white18: "#FFFFFF2E",
  white16: "#FFFFFF29",
  white08: "#FFFFFF14",
  ember45: "#FF6A0073",
} as const;

const MONO = "monospace";
const SANS = "sans-serif";

// DB copy may still carry em/en dashes: banned in baked image copy.
function clean(s: string): string {
  return s.replace(/[\u2014\u2013]/g, "-");
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<": return "&lt;";
      case ">": return "&gt;";
      case "&": return "&amp;";
      case "'": return "&apos;";
      case '"': return "&quot;";
      default: return c;
    }
  });
}

/** satori-style truncation, plain-ASCII ellipsis. */
function clamp(text: string, max: number): string {
  const t = clean(text).trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}...` : t;
}

/** Word-boundary truncation with ellipsis (for chip labels). */
function clampWord(text: string, max: number): string {
  const t = clean(text).trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return `${(sp > max * 0.5 ? cut.slice(0, sp) : cut).trimEnd()}...`;
}

/** Name initials for text-only tiles: no emoji, no gradient. */
function ogInitials(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

// ── SVG helpers (librsvg: no emoji glyphs, no satori flexbox) ────────────

/** Greedy word wrap; when over budget the last line gets an ellipsis. */
function wrapWords(text: string, maxChars: number, maxLines: number): string[] {
  const words = clamp(text, maxChars * maxLines + 20).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let i = 0;
  for (let l = 0; l < maxLines && i < words.length; l++) {
    const final = l === maxLines - 1;
    let line = "";
    while (i < words.length) {
      const next = line ? `${line} ${words[i]}` : words[i];
      if (next.length > maxChars - (final ? 3 : 0) && line) break;
      line = next;
      i++;
      if (next.length >= maxChars - (final ? 3 : 0)) break;
    }
    if (final && i < words.length) {
      const cut = `${line} ...`;
      lines.push(cut.length > maxChars ? `${cut.slice(0, maxChars - 3).trimEnd()}...` : cut);
      return lines;
    }
    lines.push(line || words[i++].slice(0, maxChars));
  }
  return lines;
}

/** Shrink font size until the wrapped text fits maxLines without cuts. */
function fitLines(
  text: string,
  maxWidthPx: number,
  baseFs: number,
  minFs: number,
  maxLines: number,
  emRatio: number,
): { fs: number; lines: string[] } {
  for (let fs = baseFs; fs > minFs; fs -= 6) {
    const chars = Math.floor(maxWidthPx / (fs * emRatio));
    const lines = wrapWords(text, chars, maxLines);
    const widest = Math.max(...lines.map((l) => l.length));
    const cut = lines[lines.length - 1].endsWith("...");
    if (!cut && lines.length <= maxLines && widest <= chars) return { fs, lines };
  }
  const chars = Math.floor(maxWidthPx / (minFs * emRatio));
  return { fs: minFs, lines: wrapWords(text, chars, maxLines) };
}

function textEl(
  x: number,
  y: number,
  s: string,
  o: { fs: number; fill: string; family?: string; weight?: number; ls?: number; anchor?: "start" | "middle" | "end" },
): string {
  const fam = o.family ?? SANS;
  const w = o.weight ? ` font-weight="${o.weight}"` : "";
  const ls = o.ls ? ` letter-spacing="${o.ls}"` : "";
  const a = o.anchor ? ` text-anchor="${o.anchor}"` : "";
  return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${o.fs}"${w}${ls} fill="${o.fill}"${a}>${escapeXml(s)}</text>`;
}

/** Chip: rounded border-only pill, mono label. Returns [svg, width]. */
function chip(x: number, y: number, label: string, ember = false): [string, number] {
  const h = 44;
  const w = Math.ceil(label.length * 15.05) + 44;
  const svg =
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="none" stroke="${ember ? C.ember45 : C.white18}" stroke-width="1"/>` +
    textEl(x + 22, y + 29, label, { fs: 20, fill: ember ? C.ember : C.white70, family: MONO, ls: 3 });
  return [svg, w];
}

function chipRow(x: number, y: number, items: Array<{ label: string; ember?: boolean }>): string {
  let cur = x;
  let svg = "";
  for (const it of items) {
    const [s, w] = chip(cur, y, it.label, it.ember);
    svg += s;
    cur += w + 14;
  }
  return svg;
}

/** Total rendered width of a chip row (chip + 14px gaps). */
function chipsWidth(items: Array<{ label: string }>): number {
  return items.reduce((sum, it) => sum + Math.ceil(it.label.length * 15.05) + 44 + 14, -14);
}

/** Shared shell: ink canvas, ember glow top-left, faint glow bottom-right. */
function shell(inner: string): string {
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
<defs>
  <radialGradient id="glow1" gradientUnits="userSpaceOnUse" cx="144" cy="-50" r="840">
    <stop offset="0" stop-color="#FF6A0040"/><stop offset="1" stop-color="#FF6A0000"/>
  </radialGradient>
  <radialGradient id="glow2" gradientUnits="userSpaceOnUse" cx="1200" cy="700" r="1000">
    <stop offset="0" stop-color="#FF6A001A"/><stop offset="1" stop-color="#FF6A0000"/>
  </radialGradient>
  <linearGradient id="pGrad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${C.ember}"/><stop offset="1" stop-color="${C.emberDeep}"/>
  </linearGradient>
</defs>
<rect width="1200" height="630" fill="${C.ink}"/>
<rect width="1200" height="630" fill="url(#glow1)"/>
<rect width="1200" height="630" fill="url(#glow2)"/>
${topBar()}
${inner}
${bottomBar()}
</svg>`;
}

function topBar(): string {
  return (
    `<g transform="translate(64, 56) scale(1.375)">` +
    `<rect x="0" y="0" width="32" height="32" rx="8" fill="${C.tile}" stroke="${C.white16}" stroke-width="0.9"/>` +
    `<rect x="5" y="7.5" width="13.5" height="4.25" rx="1.25" fill="${C.cream}"/>` +
    `<rect x="20.5" y="7.5" width="6.5" height="4.25" rx="1.25" fill="${C.ember}" fill-opacity="0.55"/>` +
    `<rect x="5" y="13.875" width="22" height="4.25" rx="1.25" fill="${C.ember}"/>` +
    `<rect x="5" y="20.25" width="11" height="4.25" rx="1.25" fill="${C.cream}" fill-opacity="0.55"/>` +
    `</g>` +
    textEl(124, 87, "PROTHER", { fs: 22, fill: C.ember, family: MONO, ls: 6 }) +
    textEl(1136, 86, "AI TOOL DIRECTORY", { fs: 18, fill: C.white35, family: MONO, ls: 4, anchor: "end" })
  );
}

function bottomBar(): string {
  return (
    `<line x1="64" y1="530" x2="1136" y2="530" stroke="${C.ember}" stroke-opacity="0.55" stroke-width="2"/>` +
    `<circle cx="69" cy="556" r="5" fill="${C.ember}"/>` +
    textEl(88, 563, "PROTHER.DEV", { fs: 20, fill: C.white50, family: MONO, ls: 4 }) +
    textEl(1136, 562, "SEARCH · COMPARE · CHOOSE", { fs: 18, fill: C.white35, family: MONO, ls: 3, anchor: "end" })
  );
}

// ── Cards ────────────────────────────────────────────────────────────────

/** Honest pricing chip label from the DB columns. */
function pricingLabel(model: string, startingPrice: string | null, isPick = false): string {
  const base = model.replace(/_/g, " ").toUpperCase();
  if (!startingPrice || model === "free" || model === "open_source") return base;
  return clampWord(`${base} · ${clean(startingPrice).toUpperCase()}`, isPick ? 20 : 26);
}

type ToolRow = {
  slug: string;
  name: string;
  tagline: string;
  pricing_model: string;
  starting_price: string | null;
  editors_pick: number;
  logo_url: string | null;
  category_id: string;
  category_name: string;
};

function toolCardSvg(t: ToolRow): string {
  const name = clean(t.name).trim();
  const isPick = t.editors_pick === 1;

  // Logo tile only when the authentic local file exists (see AGENTS.md).
  // Otherwise: text-only layout, no tile, no emoji, no gradient.
  const withLogo = Boolean((t as { _logo?: boolean })._logo);
  const textX = withLogo ? 284 : 64;
  const textW = withLogo ? 830 : 1060;

  const nameFit = fitLines(name, textW, name.length > 16 ? 68 : 84, 48, 2, 0.62);
  const nameLines = nameFit.lines;
  const nameGap = nameFit.fs * 1.05;
  const nameY0 = 322;

  const tagBudget = nameLines.length > 1 ? 1 : 2;
  const tagFit = fitLines(clean(t.tagline).trim(), textW, 30, 24, tagBudget, 0.55);
  const tagY0 = nameY0 + (nameLines.length - 1) * nameGap + 52;

  let inner = "";
  if (withLogo) {
    inner +=
      `<rect x="64" y="212" width="176" height="176" rx="40" fill="${C.tile}" stroke="${C.white16}" stroke-width="2"/>`;
  }
  inner += textEl(textX, 246, "LISTED ON PROTHER", { fs: 20, fill: C.ember, family: MONO, ls: 5 });
  inner += nameLines
    .map((ln, i) => textEl(textX, nameY0 + i * nameGap, ln, { fs: nameFit.fs, fill: C.white, weight: 900, ls: -2 }))
    .join("");
  inner += tagFit.lines
    .map((ln, i) => textEl(textX, tagY0 + i * 38, ln, { fs: tagFit.fs, fill: C.white70 }))
    .join("");
  const chips: Array<{ label: string; ember?: boolean }> = [
    { label: clampWord(t.category_name, isPick ? 20 : 26).toUpperCase() },
    { label: pricingLabel(t.pricing_model, t.starting_price, isPick) },
  ];
  if (isPick) chips.splice(1, 0, { label: "EDITOR'S PICK", ember: true });
  // Keep the row inside the right margin: fall back to the full-width
  // position (under the logo tile) when three chips would overflow.
  const startX = chipsWidth(chips) <= 1136 - 14 - textX ? textX : 64;
  inner += chipRow(startX, 476, chips);

  return shell(inner);
}

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  reading_minutes: number;
};

function postCardSvg(p: PostRow): string {
  const initials = ogInitials(clean(p.title)) || "PJ";
  const textX = 264;
  const textW = 860;

  const titleFit = fitLines(clean(p.title).trim(), textW, p.title.length > 44 ? 56 : p.title.length > 26 ? 68 : 80, 40, 2, 0.62);
  const titleGap = titleFit.fs * 1.06;
  const titleY0 = 316;
  const excerptFit = fitLines(clean(p.excerpt).trim(), textW, 26, 20, 2, 0.52);
  const exY0 = titleY0 + (titleFit.lines.length - 1) * titleGap + 48;

  let inner =
    `<rect x="64" y="222" width="156" height="156" rx="24" fill="${C.white08}" stroke="${C.white16}" stroke-width="2"/>` +
    textEl(142, 318, initials, { fs: 56, fill: C.cream, weight: 700, ls: -2, anchor: "middle" });
  inner += textEl(textX, 252, `PROTHER JOURNAL · ${clamp(p.category, 26).toUpperCase()}`, {
    fs: 20, fill: C.ember, family: MONO, ls: 5,
  });
  inner += titleFit.lines
    .map((ln, i) => textEl(textX, titleY0 + i * titleGap, ln, { fs: titleFit.fs, fill: C.white, weight: 900, ls: -2 }))
    .join("");
  inner += excerptFit.lines
    .map((ln, i) => textEl(textX, exY0 + i * 36, ln, { fs: excerptFit.fs, fill: C.white70 }))
    .join("");
  inner += chipRow(textX, 476, [
    { label: `${p.reading_minutes} MIN READ` },
    { label: "NOTES FROM THE DIRECTORY", ember: true },
  ]);
  return shell(inner);
}

function categoryCardSvg(name: string, count: number): string {
  const fit = fitLines(clean(name).trim(), 1060, name.length > 24 ? 66 : name.length > 14 ? 78 : 92, 52, 2, 0.62);
  const gap = fit.fs * 1.05;
  const y0 = 290;
  let inner = textEl(64, 190, "PROTHER · CATEGORY", { fs: 22, fill: C.ember, family: MONO, ls: 6 });
  inner += fit.lines
    .map((ln, i) => textEl(64, y0 + i * gap, ln, { fs: fit.fs, fill: C.white, weight: 900, ls: -3 }))
    .join("");
  inner += chipRow(64, 476, [{ label: `${count} TOOLS INDEXED`, ember: true }]);
  return shell(inner);
}

function siteCardSvg(): string {
  let inner = textEl(64, 190, "PROTHER · FIND THE RIGHT AI TOOL", { fs: 22, fill: C.ember, family: MONO, ls: 6 });
  inner += textEl(64, 300, "Prother · Find the", { fs: 96, fill: C.white, weight: 900, ls: -4 });
  inner += `<text x="64" y="400" font-family="${SANS}" font-size="96" font-weight="900" letter-spacing="-4" fill="${C.white}">right AI tool.<tspan fill="${C.ember}">_</tspan></text>`;
  inner += textEl(64, 470, "Human-curated AI tools, verified specs, and side-by-side comparisons.", {
    fs: 28, fill: C.white50,
  });
  return shell(inner);
}

// ── Rendering ────────────────────────────────────────────────────────────

async function renderCard(svg: string, out: string, logoAbs?: string | null): Promise<void> {
  const base = await sharp(Buffer.from(svg)).png().toBuffer();
  let logo: Buffer | null = null;
  if (logoAbs) {
    try {
      const input = await fsp.readFile(logoAbs);
      const isSvg = logoAbs.toLowerCase().endsWith(".svg");
      // High density so small-intrinsic-size vector logos rasterize crisply.
      const logoRaw = await sharp(input, isSvg ? { density: 600 } : undefined)
        .resize(120, 120, { fit: "inside" })
        .png()
        .toBuffer();
      // Center the mark on a transparent 176x176 tile canvas.
      logo = await sharp({
        create: { width: 176, height: 176, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
      })
        .composite([{ input: logoRaw, gravity: "centre" }])
        .png()
        .toBuffer();
    } catch {
      logo = null;
    }
  }
  const pipeline = logo ? sharp(base).composite([{ input: logo, left: 64, top: 212 }]) : sharp(base);
  // Palette quantization keeps flat gradient cards well under 60KB.
  await pipeline.png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(out);
}

// ── Main ─────────────────────────────────────────────────────────────────

const t0 = Date.now();
if (!existsSync(path.join(ROOT, "db", "static.db"))) {
  throw new Error("[og] db/static.db missing: run scripts/build-static-data.ts first");
}
const db = new Database(path.join(ROOT, "db", "static.db"), { readonly: true });

const liveCount = db.prepare("SELECT COUNT(*) AS c FROM tools WHERE status = 'live'").get().c;
if (liveCount === 0) {
  throw new Error("[og] empty tools table: refusing to write an empty image set");
}

for (const d of [OUT, path.join(OUT, "tools"), path.join(OUT, "posts"), path.join(OUT, "categories")]) {
  mkdirSync(d, { recursive: true });
}

const catRows = db.prepare("SELECT id, name FROM categories").all() as { id: string; name: string }[];
const catName = new Map(catRows.map((c) => [c.id, c.name]));

const toolCounts = new Map<string, number>();
for (const r of db
  .prepare(
    `SELECT category_id, COUNT(*) AS c FROM tools WHERE status = 'live' GROUP BY category_id`,
  )
  .all() as { category_id: string; c: number }[]) {
  toolCounts.set(r.category_id, r.c);
}

const tools = db
  .prepare(
    `SELECT slug, name, tagline, pricing_model, starting_price, editors_pick, logo_url, category_id
     FROM tools WHERE status = 'live' ORDER BY slug`,
  )
  .all() as Array<Omit<ToolRow, "category_name">>;

const posts = db
  .prepare(
    `SELECT slug, title, excerpt, category, reading_minutes FROM posts
     WHERE status = 'published' ORDER BY (published_at IS NULL), published_at DESC`,
  )
  .all() as PostRow[];

const categories = db
  .prepare("SELECT id, slug, name FROM categories ORDER BY sort_order")
  .all() as { id: string; slug: string; name: string }[];

let written = 0;
const noLogo: string[] = [];
const logoFail: string[] = [];

// Site card.
await renderCard(siteCardSvg(), path.join(OUT, "site.png"));
written++;

// Tool cards.
for (const t of tools) {
  const row: ToolRow = {
    ...t,
    category_name: catName.get(t.category_id) ?? "AI TOOLS",
    _logo: false,
  } as ToolRow;

  let logoAbs: string | null = null;
  if (t.logo_url && t.logo_url.startsWith("/logos/")) {
    const abs = path.join(ROOT, "public", t.logo_url);
    if (existsSync(abs)) {
      logoAbs = abs;
      (row as { _logo?: boolean })._logo = true;
    } else {
      noLogo.push(`${t.slug} (${t.logo_url} missing from public/)`);
    }
  } else if (t.logo_url) {
    noLogo.push(`${t.slug} (${t.logo_url} is remote)`);
  }

  try {
    await renderCard(toolCardSvg(row), path.join(OUT, "tools", `${t.slug}.png`), logoAbs);
    written++;
  } catch (err) {
    logoFail.push(t.slug);
    console.warn(`[og] failed ${t.slug}:`, err instanceof Error ? err.message : err);
  }
}

// Post cards.
for (const p of posts) {
  await renderCard(postCardSvg(p), path.join(OUT, "posts", `${p.slug}.png`));
  written++;
}

// Category cards (emoji-free: name + tool count only).
for (const c of categories) {
  await renderCard(categoryCardSvg(c.name, toolCounts.get(c.id) ?? 0), path.join(OUT, "categories", `${c.slug}.png`));
  written++;
}

const secs = ((Date.now() - t0) / 1000).toFixed(1);
console.log(
  `[og] wrote ${written} cards to public/og in ${secs}s (tools: ${tools.length}, posts: ${posts.length}, categories: ${categories.length}, site: 1)`,
);
if (noLogo.length > 0) {
  console.log(`[og] text-only cards (no local logo file) for ${noLogo.length} tools:`);
  for (const n of noLogo) console.log(`  - ${n}`);
}
if (logoFail.length > 0) console.warn(`[og] render failures: ${logoFail.join(", ")}`);
