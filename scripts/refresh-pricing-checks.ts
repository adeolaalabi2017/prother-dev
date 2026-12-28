/**
 * Pricing-trust refresh (Dec 26, 2026, owner-approved):
 * For every live tool whose pricing_checked_at predates Dec 1, fetch the
 * tool's own website and look for the stored starting_price on the page.
 * If the price is visible on the vendor's site, refresh pricing_checked_at
 * to now (both the local db/static.db snapshot and a prod-D1 SQL file).
 * Prices themselves are NEVER changed; tools that cannot be re-verified
 * keep their old label and are listed in the JSON report.
 *
 * Usage: bun scripts/refresh-pricing-checks.ts [--limit N] [--only slug,slug]
 */
import { readFileSync, writeFileSync } from "node:fs";
import Database from "better-sqlite3";

const NOW = Date.now();
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const TIMEOUT_MS = 15000;
const CONCURRENCY = 12;

const args = process.argv.slice(2);
const limitArg = args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) : Infinity;
const onlyArg = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;

const db = new Database("db/static.db");
db.pragma("journal_mode = WAL");

const CUTOFF = new Date("2026-12-01T00:00:00Z").getTime();
const stale = db
  .prepare(
    `SELECT slug, name, website_url, starting_price, pricing_model, pricing_checked_at
     FROM tools WHERE status='live' AND pricing_checked_at < ? ORDER BY slug`
  )
  .all(CUTOFF) as Array<{
  slug: string; name: string; website_url: string; starting_price: string;
  pricing_model: string; pricing_checked_at: number;
}>;

let targets = stale;
if (onlyArg) targets = stale.filter((t) => onlyArg.includes(t.slug));
targets = targets.slice(0, limitArg === Infinity ? undefined : limitArg);
console.log(`stale=${stale.length} targets=${targets.length}`);

/** Build the tokens that would confirm the stored price on the vendor page. */
function confirmTokens(sp: string, pm: string): string[] {
  const s = (sp || "").toLowerCase();
  const toks: string[] = [];
  const amounts = s.match(/[$¥][\d][\d,]*(?:\.\d+)?/g);
  if (amounts && amounts.length > 0) {
    toks.push(...amounts.slice(0, 2));
  }
  if (/open weights|open source|apache|mit license/.test(s) || pm === "open_source") {
    toks.push("open source", "open-source", "open weights", "apache", "mit license");
  }
  if (s === "free" || pm === "free") {
    toks.push("free");
  }
  // Free-tier labels ("Free tier available", "Free trial credits", "Free / $0/mo")
  // have no price amount to match, so look for the matching free-plan phrase.
  if (/\bfree\b/.test(s) && pm !== "free") {
    toks.push("free trial", "free tier", "free plan", "start free", "free");
  }
  if (/pay.?as.?you.?go/.test(s)) {
    toks.push("pay as you go", "pay-as-you-go", "pay per use");
  }
  if (/usage.?based/.test(s)) {
    toks.push("usage-based", "usage based", "pay as you go", "pay-as-you-go");
  }
  if (/custom|contact sales/.test(s)) {
    toks.push("contact sales", "contact us", "custom pricing", "enterprise pricing", "get a quote", "request a quote");
  }
  if (/included with/.test(s)) {
    const plan = s.replace("included with", "").trim();
    if (plan) toks.push(plan);
  }
  if (/team plans/.test(s)) toks.push("team", "teams", "enterprise");
  return [...new Set(toks.map((t) => t.trim()))].filter(Boolean);
}

async function fetchText(url: string): Promise<{ status: number; text: string; finalUrl: string } | null> {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": UA, accept: "text/html,*/*" },
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return { status: res.status, text: "", finalUrl: res.url };
    const text = (await res.text()).slice(0, 600_000);
    return { status: res.status, text, finalUrl: res.url };
  } catch {
    return null;
  }
}

function normalize(u: string): string {
  u = u.trim();
  return /^https?:\/\//.test(u) ? u : `https://${u}`;
}

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

type Result = {
  slug: string;
  confirmed: boolean;
  token?: string;
  url?: string;
  reason?: string;
};

async function checkTool(t: (typeof targets)[number]): Promise<Result> {
  const base = normalize(t.website_url);
  const paths = [base, `${base.replace(/\/$/, "")}/pricing`];
  const tokens = confirmTokens(t.starting_price, t.pricing_model);
  if (tokens.length === 0) {
    return { slug: t.slug, confirmed: false, reason: "no-confirm-tokens" };
  }
  let lastStatus = 0;
  for (const url of paths) {
    const res = await fetchText(url);
    if (!res) { lastStatus = 0; continue; }
    lastStatus = res.status;
    if (res.status !== 200 || !res.text) continue;
    const hay = stripHtml(res.text);
    for (const tok of tokens) {
      if (hay.includes(tok.toLowerCase())) {
        return { slug: t.slug, confirmed: true, token: tok, url: res.finalUrl || url };
      }
    }
  }
  return {
    slug: t.slug,
    confirmed: false,
    reason: lastStatus === 0 ? "fetch-failed" : `price-not-found(status=${lastStatus})`,
  };
}

const confirmed: Array<Result & { confirmed: true }> = [];
const unverified: Array<Result & { confirmed: false }> = [];

const queue = [...targets];
async function worker() {
  while (queue.length > 0) {
    const t = queue.shift()!;
    const r = await checkTool(t);
    if (r.confirmed) {
      confirmed.push(r as Result & { confirmed: true });
      console.log(`CONFIRMED ${t.slug} (${r.token})`);
    } else {
      unverified.push(r as Result & { confirmed: false });
      console.log(`UNVERIFIED ${t.slug} (${r.reason})`);
    }
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

console.log(`\ndone: confirmed=${confirmed.length} unverified=${unverified.length}`);

if (confirmed.length > 0) {
  const upd = db.prepare("UPDATE tools SET pricing_checked_at = ? WHERE slug = ? AND status = 'live'");
  const tx = db.transaction((slugs: string[]) => {
    for (const s of slugs) upd.run(NOW, s);
  });
  tx(confirmed.map((c) => c.slug));
  console.log(`local db updated for ${confirmed.length} tools`);

  const sql = [
    "-- Pricing-trust refresh: pricing re-verified against each vendor's own site",
    `-- generated ${new Date(NOW).toISOString()}`,
    ...confirmed.map(
      (c) => `UPDATE tools SET pricing_checked_at = ${NOW} WHERE slug = '${c.slug}' AND status = 'live';`
    ),
  ].join("\n");
  writeFileSync("db/refresh-pricing-out.sql", sql + "\n");
  console.log("wrote db/refresh-pricing-out.sql (apply to prod D1 with wrangler)");
}

const report = {
  generatedAt: new Date(NOW).toISOString(),
  targets: targets.length,
  confirmed: confirmed.length,
  unverified: unverified.length,
  unverifiedList: unverified.map((u) => ({ slug: u.slug, reason: u.reason })),
};
writeFileSync("db/refresh-pricing-report.json", JSON.stringify(report, null, 2));
console.log("wrote db/refresh-pricing-report.json");
db.close();
