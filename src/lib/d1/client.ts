/**
 * D1 client for Workers (Cloudflare target of the Convex migration).
 *
 * - On Workers (OpenNext): binds via getCloudflareContext().env.DB.
 * - Static export build (STATIC_DATA=1, `bun run static:build`): binds the
 *   build-time SQLite snapshot (db/static.db, produced by
 *   scripts/build-static-data.ts from `wrangler d1 export prother --remote`)
 *   through better-sqlite3, so the whole drizzle read layer works unchanged
 *   while Next pre-renders every page. Read-only: no static page may write.
 * - Local `bun run dev` / preview without bindings: returns null so callers
 *   fall back to the Convex path in src/lib/data.ts (dual-run period).
 */
import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";
import { drizzle as drizzleSqlite } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

let cached: DrizzleD1Database<typeof schema> | null = null;

export async function getD1(): Promise<DrizzleD1Database<typeof schema> | null> {
  if (cached) return cached;
  // Static export: the snapshot file is the entire data source. A missing
  // file is a hard setup error - returning null here would silently route
  // the whole pre-render to the stale Convex dev deployment.
  if (process.env.STATIC_DATA === "1") {
    const { default: Database } = await import("better-sqlite3");
    const db = new Database("db/static.db", {
      readonly: true,
      fileMustExist: true,
    });
    // The better-sqlite3 and D1 drizzle dialects expose the same read
    // builder; the query layer (queries/queries2/content/community) is
    // dialect-agnostic select() code, so the cast is safe for reads.
    cached = drizzleSqlite(db, { schema }) as unknown as DrizzleD1Database<
      typeof schema
    >;
    return cached;
  }
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const ctx = await getCloudflareContext({ async: true });
    const db = (ctx.env as Record<string, unknown>).DB as
      | import("@cloudflare/workers-types").D1Database
      | undefined;
    if (!db) return null;
    cached = drizzle(db, { schema });
    return cached;
  } catch {
    return null;
  }
}

/** True when running with a D1 binding (Workers prod/preview). */
export async function hasD1(): Promise<boolean> {
  return (await getD1()) !== null;
}

/** Observability label for API responses: which store actually served reads. */
export async function dataBackendLabel(): Promise<"d1" | "convex"> {
  return (await getD1()) !== null ? "d1" : "convex";
}
