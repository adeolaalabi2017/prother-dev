"use client";

import { ToolExplorer } from "./tool-explorer";

/**
 * The palette used to need Convex realtime context; the static export
 * serves trending and results from the baked catalog, so the provider
 * wrapper is gone and the explorer mounts directly.
 */
export function ToolExplorerWithProvider() {
  return <ToolExplorer />;
}
