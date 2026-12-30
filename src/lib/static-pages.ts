/**
 * Editable static page copy (Site settings channel).
 *
 * Pages keep their baked defaults here; a stored setting key
 * (`page.about` / `page.advertise` / `page.privacy` / `page.terms`)
 * overrides any subset of fields: kicker, title, updated, intro, and
 * sections (H/P pairs, used by the legal pages). Missing fields and bad
 * JSON always fall back to the baked defaults — a broken setting can
 * never 500 a page.
 */
export type StaticSection = { h: string; p: string };

export type StaticPageCopy = {
  kicker: string;
  title: string;
  updated?: string;
  intro: string;
  /** Legal pages render these H/P sections. Empty = keep baked sections. */
  sections: StaticSection[];
};

export const STATIC_PAGE_KEYS = ["page.about", "page.advertise", "page.privacy", "page.terms"] as const;
export type StaticPageKey = (typeof STATIC_PAGE_KEYS)[number];

export const STATIC_PAGE_LABELS: Record<StaticPageKey, string> = {
  "page.about": "About",
  "page.advertise": "Advertise",
  "page.privacy": "Privacy Policy",
  "page.terms": "Terms of Service",
};

const CONTACT = "makers@prother.dev";

export const DEFAULT_PAGES: Record<StaticPageKey, StaticPageCopy> = {
  "page.about": {
    kicker: "About Prother",
    title: "Prother: the curated AI tools directory.",
    intro:
      "Prother is a human-curated directory for AI products and tools. We do not accept open submissions: every tool is selected and reviewed by our editors against six published standards, organized into 8 categories, and presented with honest pricing and side-by-side comparisons.",
    sections: [], // rich section components render below
  },
  "page.advertise": {
    kicker: "Advertise",
    title: "Put your product in front of builders.",
    intro:
      "Clearly-labeled placements, one sponsor per slot, cookieless audience measurement. Direct sale, no middlemen.",
    sections: [],
  },
  "page.privacy": {
    kicker: "Legal",
    title: "Privacy Policy",
    updated: "Last updated: December 20, 2026",
    intro: `Prother is a read-only, human-curated directory for discovering AI tools. We do not gather personal user data, require accounts, or accept public tool submissions. Questions: ${CONTACT}.`,
    sections: [
      {
        h: "No user data collection",
        p: "Browsing, searching, and comparing tools on Prother work without signing in. We do not run user accounts, forms, comments, or public submission pipelines, and we do not collect, store, or sell personal information from visitors.",
      },
      {
        h: "No tracking cookies",
        p: "Prother does not set tracking cookies or collect personal analytics profiles. Any aggregate site metrics we review (such as page views by day) contain no IP addresses, user-agent strings, or personal identifiers.",
      },
      {
        h: "Cookies and notices",
        p: "If we ever introduce optional third-party services (such as advertising vendors) that set cookies or collect identifiers, we will display a clear cookie banner and any required privacy notice before those cookies are used.",
      },
      {
        h: "Email correspondence",
        p: `If you email us directly at ${CONTACT} (for example, to flag an outdated price or request a listing correction), we use your email address only to read and reply to your message.`,
      },
      {
        h: "External links",
        p: "Prother links to third-party tool websites, documentation, and repositories. Those sites operate under their own privacy policies and practices, which we do not control.",
      },
      {
        h: "Changes",
        p: "Material changes to this policy will be noted here with a new revision date. Continued use of Prother after changes take effect constitutes acceptance.",
      },
    ],
  },
  "page.terms": {
    kicker: "Legal",
    title: "Terms of Service",
    updated: "Last updated: December 20, 2026",
    intro: `By using Prother you agree to these terms. If you don't agree, please don't use the site. Contact: ${CONTACT}.`,
    sections: [
      {
        h: "Curated directory",
        p: "Prother is an editorially curated directory of AI tools. Listings are selected, written, and maintained by our editors against published listing standards. We do not offer public tool submissions, user accounts, or user-generated listings.",
      },
      {
        h: "Corrections and takedowns",
        p: `We aim to keep pricing, links, and product descriptions accurate. If you represent a listed product and want to request a factual correction or removal, email ${CONTACT}.`,
      },
      {
        h: "Acceptable use",
        p: "You may browse, search, and share links to Prother freely. Do not scrape the site aggressively, interfere with its availability, or misrepresent Prother's editorial selections as paid endorsements.",
      },
      {
        h: "Third-party links and marks",
        p: "Product names, logos, and trademarks shown in the directory belong to their respective owners and are used strictly for identification. Linking to a tool does not imply partnership or endorsement.",
      },
      {
        h: "Service as-is",
        p: "Prother is provided \"as is\" without warranties. Tool information (pricing, features, availability) changes quickly; we fact-check but can't guarantee every detail. To the maximum extent permitted by law, Prother is not liable for decisions you make based on directory content or for downtime.",
      },
      {
        h: "Changes",
        p: "We may update these terms; material changes will be noted here with a new revision date. Continued use after changes take effect constitutes acceptance.",
      },
    ],
  },
};

/** Parses a stored setting into a partial override; null when unset/broken. */
export function parseStaticPageOverride(
  raw: string | undefined
): Partial<StaticPageCopy> | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw) as Record<string, unknown>;
    if (typeof d !== "object" || d === null) return null;
    const out: Partial<StaticPageCopy> = {};
    if (typeof d.kicker === "string" && d.kicker.trim()) out.kicker = d.kicker.trim().slice(0, 60);
    if (typeof d.title === "string" && d.title.trim()) out.title = d.title.trim().slice(0, 120);
    if (typeof d.updated === "string") out.updated = d.updated.trim().slice(0, 80) || undefined;
    if (typeof d.intro === "string" && d.intro.trim()) out.intro = d.intro.trim().slice(0, 2000);
    if (Array.isArray(d.sections)) {
      const sections = d.sections
        .filter(
          (s): s is { h: unknown; p: unknown } =>
            typeof s === "object" && s !== null && typeof (s as { h?: unknown }).h === "string" && typeof (s as { p?: unknown }).p === "string"
        )
        .slice(0, 60)
        .map((s) => ({
          h: (s.h as string).trim().slice(0, 120),
          p: (s.p as string).trim().slice(0, 4000),
        }))
        .filter((s) => s.h && s.p);
      out.sections = sections;
    }
    return out;
  } catch {
    return null;
  }
}

/** Merged copy for a page: baked defaults with any stored override applied. */
export function staticPageCopy(
  key: StaticPageKey,
  raw: string | undefined
): StaticPageCopy {
  const base = DEFAULT_PAGES[key];
  const override = parseStaticPageOverride(raw);
  if (!override) return base;
  return { ...base, ...override };
}
