import type { Metadata } from "next";
import { ThemeProvider } from "@/components/prother/theme-provider";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ScrollProgress } from "@/components/prother/scroll-progress";
import { BackToTop } from "@/components/prother/back-to-top";
import { ToolExplorerHost } from "@/components/prother/tool-explorer-host";
import { SiteHeader } from "@/components/prother/site-header";
import { SiteFooter } from "@/components/prother/site-footer";
import { siteUrl } from "@/lib/site-url";
import { createServerConvexClient } from "@/lib/convex";
import { shadowSiteSettings } from "@/lib/data";
import { THEME_INLINE_SCRIPT } from "@/lib/theme-script";

/**
 * Typography: the SF Pro family. SF Pro is Apple's system font, so instead of
 * a webfont download we point --font-sans (globals.css @theme) at the native
 * SF Pro stack: Apple devices render SF Pro Display/Text, other platforms get
 * their tuned system equivalent.
 *
 * The tradeoff, stated plainly: the display type uses weight 900 with negative
 * tracking, which only resolves as designed on SF Pro. Stacks that top out at
 * 700 synthesize the extra weight, and tight tracking looks loose on wider
 * faces. That is accepted for a zero-download, zero-CLS font strategy, and the
 * fallback chain in globals.css is ordered to minimise the gap. If a webfont
 * is ever worth the request, `next/font/google` is already available and
 * Inter is the closest free match to SF Pro's metrics.
 */

/**
 * Root metadata reads the CMS-managed SEO defaults (SiteSetting KV, Task 32)
 * with the locked copy as fallback, so the Admin Console can retune the site's
 * default unfurl without a deploy. Page-level generateMetadata overrides.
 */
export async function generateMetadata(): Promise<Metadata> {
  let title = "Prother · Find the right AI tool";
  let description =
    "Search and discover curated AI tools across 8 categories. Honest pricing, verified specs, real reviews, and side-by-side feature comparisons without pay-to-win.";
  let faviconUrl = "";
  // Convex-only (site settings cutover). Metadata must never 500 the shell:
  // a failed settings read falls back to the locked defaults below.
  let map: Record<string, string> | null = null;
  try {
    map = await shadowSiteSettings(createServerConvexClient());
  } catch {
    map = null;
  }
  if (map) {
    if (map["seo.defaultTitle"]) title = map["seo.defaultTitle"];
    if (map["seo.defaultDescription"])
      description = map["seo.defaultDescription"];
    faviconUrl = map["branding.faviconUrl"] ?? "";
    // Editor-uploaded favicons served from the retired media route have no
    // static counterpart: fall back to the committed icons instead of a
    // dead link on every page.
    if (faviconUrl.startsWith("/api/")) faviconUrl = "";
  }

  return {
    metadataBase: new URL(
      // Same fallback as robots.ts/sitemap.ts — a mismatched default would put
      // localhost into every og:image/canonical URL in production.
      siteUrl(),
    ),
    title,
    description,
    keywords: [
      "Prother",
      "AI tools",
      "AI tools directory",
      "AI tools search",
      "best AI tools",
      "AI products",
      "find AI tools",
    ],
    openGraph: {
      title,
      description,
      siteName: "Prother",
      type: "website",
      locale: "en_US",
      // Static share card, prerendered at build (scripts/build-og-images.ts).
      images: [{ url: "/og/site.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og/site.png"],
    },
    alternates: {
      types: { "application/rss+xml": "/rss.xml" },
    },
    icons: faviconUrl
      ? [{ url: faviconUrl }]
      : [
          { url: "/favicon.ico", sizes: "32x32" },
          { url: "/icon.png", sizes: "32x32", type: "image/png" },
          { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
  };
}

/**
 * Shared chrome — header, footer, and the back-to-top control live here so
 * every dedicated route gets the same shell. The old deep-link overlay stack
 * (GlobalOverlays, AuthProvider, analytics pings) was retired with the
 * static export: those features needed a runtime server.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sets html.light/.dark before first paint (no theme flash). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INLINE_SCRIPT }} />
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT ? (
          /* Plain tag (not next/script) so the exact AdSense snippet Google's
             site-checker looks for is present in the served HTML, not only
             after hydration. */
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(process.env.NEXT_PUBLIC_ADSENSE_CLIENT)}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="antialiased bg-background text-foreground">
        {/* Skip-to-content: WCAG 2.4.1 bypass block. Visually hidden until
            focused, then renders as a fixed top-bar link so keyboard users
            can jump past the sticky header in one Tab press. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-ember focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-coal focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        {/* Dark is the brand default; the header toggle flips to the warm
            paper light theme (globals.css html.light token remap). The
            class is set pre-hydration by our inline theme script, so
            there is no first-paint flash. */}
        <ThemeProvider>
          <div className="flex min-h-screen flex-col overflow-x-clip bg-ink text-foreground">
              <ScrollProgress />
              <SiteHeader />
              <main id="main-content" className="flex-1">{children}</main>
              <SiteFooter />
              <BackToTop />
              {/* ⌘K command palette (static catalog, no Convex) */}
              <ToolExplorerHost />
          </div>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
