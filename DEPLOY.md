# Deploying Prother

Prother ships in two modes. The **static export** (branch `static-export`,
the current direction) builds every page at deploy time from a prod D1
snapshot and hosts it on Cloudflare Pages - no server at runtime. The
legacy **Workers/OpenNext** pipeline below stays documented for `main`
until the static branch merges and the cutover completes.

---

# Static export (Cloudflare Pages)

`bun run static:build` produces a fully static site in `out/`:

1. `scripts/build-static-data.ts` exports prod D1 (`wrangler d1 export
   prother --remote` into `db/static-d1.sql`, which is gitignored: prod
   dumps hold live credentials and must never be committed; pass
   `--refresh` to re-export) into `db/static.db`, and emits the client catalog
   `public/data/index.json` (tools, categories, posts, trending) plus
   `public/data/site.json` (CMS settings + stats).
2. `scripts/build-og-images.ts`, `scripts/build-badges.ts` and
   `scripts/build-rss.ts` prerender the share cards (`public/og/`),
   embed badges (`public/badges/`) and the RSS feed (`public/rss.xml`)
   that the retired `/api/og`, `/api/badge/[slug]` and `/api/rss` routes
   used to compute per request.
3. `next build` with `STATIC_DATA=1` runs `output: "export"`: all reads go
   through the drizzle layer bound to `db/static.db`
   (`src/lib/d1/client.ts`), so pages, sitemap and metadata bake from the
   snapshot. Search, directory filtering/sorting and trending run
   client-side over `public/data/index.json`
   (`src/lib/client-index.ts`).

Deploy: the `static-deploy` GitHub Action refreshes the D1 snapshot (needs
`CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` secrets; falls back to the
committed snapshot without them), builds, and runs
`wrangler pages deploy out`. Runtime headers/redirects live in
`public/_headers` and `public/_redirects` (Cloudflare Pages format); the
in-Next `redirects()`/`headers()` are skipped under the export.

Retired with the static export: accounts/sessions (NextAuth), admin
console, forums, comments/reviews submission, claims, tool submissions,
ad serving, first-party analytics, media upload. The interactive slivers
that remain (search, filters, compare tray, share) run client-side.

Data freshness: the catalog is baked per deploy. New tools appear when the
deploy workflow runs, not in real time.

---

# Cloudflare Workers (legacy, OpenNext)

Next.js on Workers with static assets, driven by `@opennextjs/cloudflare`
(Pages + `@cloudflare/next-on-pages` are deprecated/maintenance-mode).
`@opennextjs/cloudflare@1.20.x` requires `next >= 16.3.3` — the repo pins
Next 16.3.5 for exactly this reason.

## Current architecture (post-Convex cutover)

| Concern | Where it lives | Workers-safe? |
| --- | --- | --- |
| Reads + writes (tools, posts, forum, community, ads, analytics, SEO) | Convex (`NEXT_PUBLIC_CONVEX_URL`) | Yes (fetch-based client) |
| Media bytes | Convex file storage (`_storage`), served as 307s from `/api/media/[id]` | Yes |
| Sessions / users | Convex auth store (`AUTH_STORE=convex`) | Yes |
| Magic-link SMTP | `sendVerificationRequest` hook in `src/lib/auth.ts` (dev-inbox stand-in) | Needs a real transport in prod |
| `db/auth.db` fallbacks | Dynamic `import()` only — never evaluated on Workers | Yes (dead code paths there) |

There is no Prisma, SQLite, or filesystem access left on any request path:
settings PUT keeps a `custom.db` backup row and `isUserBanned`/avatar-clear
keep auth.db fallbacks, but all three import the native binding dynamically
and only execute on Node. The `d1_databases` reservation once noted here is
obsolete — no D1/Turso/split deployment is needed anymore.

## Required environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CONVEX_URL` | Convex deployment (bake at build time for client components too) |
| `AUTH_STORE=convex` | Serve NextAuth sessions from Convex (default `sqlite` is Node-only) |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for OG/canonical URLs (defaults to `https://prother.dev`) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional — enables Google OAuth alongside magic links |
| `EMAIL_FROM` | Sender for magic links once SMTP is wired |
| `AUTH_DEV_LINKS=false` | Set in production (disables the dev-inbox endpoint) |

## Deploy

```bash
bun install
bun run cf:preview          # builds .open-next/ and serves it locally on workerd
wrangler login              # one-time browser auth (or set CLOUDFLARE_API_TOKEN)
bun run cf:deploy           # build + deploy → https://prother.<account>.workers.dev
```

- Custom domain: Cloudflare dashboard → Workers & Pages → prother →
  Domains & Routes (or `wrangler deploy` again after adding the route).
- Type-safe bindings (KV/R2 later): `bun run cf:typegen` generates
  `cloudflare-env.d.ts` (`CloudflareEnv` interface).
- Local dev with real bindings: `NEXT_CF_DEV=1 bun run dev`.
- Local dev against Convex: `npx convex dev` + `.env.local` with
  `NEXT_PUBLIC_CONVEX_URL` (and `AUTH_STORE=convex` for the Convex session store).
- Local Worker preview caveat: workerd cannot reach host-loopback URLs, so
  `.dev.vars` must use a LAN-reachable Convex URL (e.g.
  `http://192.168.x.x:3210`, not `http://127.0.0.1:3210`). The same applies
  to any private-IP backend behind `global_fetch_strictly_public`.
- Windows shells don't support the `VAR=value cmd` prefix used by the `cf:*`
  scripts — run under WSL/Git Bash, or set `NEXT_OUTPUT=cloudflare` manually.

## Pre-launch checklist

- [ ] Production Convex deployment created; `NEXT_PUBLIC_CONVEX_URL` points at it
- [ ] Data imported (`node scripts/export-to-convex.ts` + `backfill-auth-to-convex.ts`)
- [ ] `AUTH_STORE=convex` set in the Worker environment
- [ ] Real SMTP wired into `sendVerificationRequest` (or magic-link login stays dev-only)
- [ ] `AUTH_DEV_LINKS=false` in production
- [ ] Branding logo/favicon re-uploaded via the admin console (old rows reference pre-migration bytes)
- [ ] `bun run cf:preview` smoke-tested: homepage, `/tools`, sign-in, admin console

## Caching (optional)

ISR/revalidation cache is per-isolate by default. For durable caching add a
KV or R2 binding and wire `kvIncrementalCache` / `r2IncrementalCache` in
`open-next.config.ts` (see OpenNext docs → Incremental cache).
