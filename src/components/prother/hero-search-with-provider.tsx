"use client";

import { HeroSearch } from "./hero-search";

/**
 * The search island used to need Convex realtime context; the static export
 * serves results from the baked catalog, so the provider wrapper is gone.
 */
export function HeroSearchWithProvider() {
  return <HeroSearch />;
}
