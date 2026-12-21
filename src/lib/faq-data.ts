/**
 * Shared FAQ data for Prother. Plain (non-"use client") module so both client
 * components (Faq accordion) and server components (the /about JSON-LD) can
 * import the real array — client-module exports become opaque client
 * references on the server, and calling .map on one crashes prerender.
 */
export const FAQS = [
  {
    q: "What is Prother?",
    a: "A human-curated search and discovery directory for AI products and tools. Every listing is selected by our editors across eight categories (AI models, conversational AI, generative content, NLP utilities, computer vision, data analytics, automation, and developer platforms) with honest pricing and side-by-side comparisons.",
  },
  {
    q: "How are tools chosen and ranked?",
    a: "Every listing is hand-picked and reviewed by our editors against six published standards, with no open public submissions and no pay-to-play placements. Editor's Pick and curated badges are earned through hands-on evaluation, never payment.",
  },
  {
    q: "Do you accept tool submissions or host launches?",
    a: "No. Prother is a curated reference directory: no open submission queue, no launch days, no upvoting, and no leaderboards. Tools are added by our editors once they clear all six published standards. To flag a correction, email makers@prother.dev.",
  },
  {
    q: "How much does it cost?",
    a: "Free to use, forever: browsing, search, and side-by-side comparisons require no account and collect no personal data.",
  },
];
