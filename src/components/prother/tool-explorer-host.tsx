"use client";

import dynamic from "next/dynamic";

/**
 * Client-only mount for the ToolExplorer overlay.
 *
 * next/dynamic with ssr:false cannot live in a Server Component, so the
 * layout imports this host instead. The palette runs on the baked catalog;
 * no Convex runtime is involved.
 */
export const ToolExplorerHost = dynamic(
  () =>
    import("./tool-explorer-with-provider").then((m) => ({ default: m.ToolExplorerWithProvider })),
  { ssr: false },
);
