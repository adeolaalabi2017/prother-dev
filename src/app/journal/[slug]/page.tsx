import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3, Feather } from "lucide-react";
import { clamp } from "@/lib/og";
import { renderMarkdown } from "@/lib/markdown";
import { cn } from "@/lib/utils";
import { INITIALS_TILE, initialsOf } from "@/components/prother/initials";
import { Breadcrumbs } from "@/lib/breadcrumbs";
import { getD1 } from "@/lib/d1/client";
import { posts } from "@/lib/d1/schema";
import { eq } from "drizzle-orm";
import { createServerConvexClient } from "@/lib/convex";
import { shadowBlogDetail } from "@/lib/data";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { extractDirectoryConnections } from "@/lib/journal-relations";
import { JournalDirectoryBridge } from "@/components/prother/journal-directory-bridge";
import { QuickAnswerCard, RelatedLinksBlock } from "@/components/prother/seo-enhancements";
import { postSeoOverride, relatedLinksFor } from "@/lib/seo-quick-wins";

// Prerendered at build time: one page per published post.
export async function generateStaticParams() {
  const db = await getD1();
  if (!db) return [];
  const rows = await db
    .select({ slug: posts.slug })
    .from(posts)
    .where(eq(posts.status, "published"));
  return rows.map((r) => ({ slug: r.slug }));
}

const SITE_BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prother.dev";

type Params = { params: Promise<{ slug: string }> };

async function getPublishedPost(slug: string) {
  // Prisma-shaped bundle (pipe tags + Dates).
  const res = await shadowBlogDetail(createServerConvexClient()!, slug);
  if ("error" in res) return null;
  const p = res.post;
  return {
    ...p,
    tags: p.tags.join("|"),
    publishedAt: p.publishedAt ? new Date(p.publishedAt) : null,
    updatedAt: new Date(p.updatedAt),
  };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return {};

  const override = postSeoOverride(slug);
  const title = override?.title ?? (post.seoTitle || `${post.title} | Prother Journal`);
  const description = clamp(override?.description ?? (post.seoDescription || post.excerpt), 200);
  return {
    title,
    description,
    alternates: { canonical: `/journal/${post.slug}` },
    keywords: post.keywords
      ? post.keywords.split(",").map((k) => k.trim()).filter(Boolean)
      : undefined,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      authors: [post.author],
      images: [
        { url: `/og/posts/${encodeURIComponent(post.slug)}.png`, width: 1200, height: 630 },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/og/posts/${encodeURIComponent(post.slug)}.png`],
    },
  };
}

function dateLabel(iso: Date | null): string {
  if (!iso) return "Unpublished";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** /journal/[slug]: the real, crawlable article page. */
export default async function JournalArticlePage({ params }: Params) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  const html = renderMarkdown(post.body);
  const postOverride = postSeoOverride(post.slug);
  const postRelatedLinks = relatedLinksFor("post", post.slug);
  const tags = post.tags ? post.tags.split("|").filter(Boolean) : [];
  // Cover ships on the post row (no raw-SQL merge needed).
  const coverUrl = post.coverUrl ?? null;
  const directoryConnections = extractDirectoryConnections(post.slug, post.body, post.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: "Prother" },
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    articleSection: post.category,
    keywords: post.keywords ?? tags.join(", "),
    image: `${SITE_BASE}/og/posts/${encodeURIComponent(post.slug)}.png`,
    mainEntityOfPage: `${SITE_BASE}/journal/${encodeURIComponent(post.slug)}`,
  };

  return (
    <div className="bg-ink pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6 md:max-w-3xl">        {/* breadcrumbs: visible nav + BreadcrumbList JSON-LD, above the H1 */}
        <div className="mb-6">
          <Breadcrumbs
            trail={[
              { name: "Home", href: "/" },
              { name: "Journal", href: "/journal" },
              { name: post.title },
            ]}
          />
        </div>

        {/* back */}
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 font-mono text-sm tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-ember"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to Journal
        </Link>

        {/* header */}
        <header className="mt-8">
          <p className="font-mono text-xs tracking-[0.3em] text-ember-tint uppercase">
            Prother Journal
            <span className="text-white/55"> · {post.category}</span>
          </p>

          <div className="mt-4 flex items-start gap-4">
            <div
              aria-hidden
              className={cn(
                INITIALS_TILE,
                "size-16 text-lg",
              )}
            >
              {initialsOf(post.title)}
            </div>
            <h1 className="min-w-0 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl">
              {post.title}
            </h1>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-wider text-white/60 uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Feather className="size-3" aria-hidden />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3" aria-hidden />
              {dateLabel(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3" aria-hidden />
              {post.readingMinutes} min read
            </span>
          </div>

          {/* Uploaded cover art (Task 34): hero banner; the emoji tile above
              stays as the fallback when the post has no image. */}
          {coverUrl && (
            <div className="mt-8 overflow-hidden rounded-lg border border-white/10">
              <img
                src={coverUrl}
                alt={`${post.title} cover`}
                className="aspect-video w-full object-cover"
              />
            </div>
          )}
        </header>

        {/* body */}
        <div
          className="post-body mt-10"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {postOverride?.quickAnswer && (
          <QuickAnswerCard answer={postOverride.quickAnswer} />
        )}

        {/* Connected Directory Entities & Spec Hub */}
        <JournalDirectoryBridge
          toolSlugs={directoryConnections.toolSlugs}
          comparisonSlugs={directoryConnections.comparisonSlugs}
          categorySlug={directoryConnections.categorySlug}
        />

        {postRelatedLinks.length > 0 && (
          <RelatedLinksBlock links={postRelatedLinks} />
        )}

        {/* tags */}
        {tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs tracking-wider text-white/50 uppercase"
              >
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* footer */}
        <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs tracking-wider text-white/55 uppercase">
            Published {dateLabel(post.publishedAt)} · {post.views} views
          </p>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 font-mono text-sm tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-ember"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            More from the Journal
          </Link>
        </footer>
      </article>
    </div>
  );
}
