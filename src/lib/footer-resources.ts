/**
 * Cards for the "More resources" block in the sitewide footer.
 * Titles and descriptions are copied from post/guide metadata so the
 * client footer does not import article bodies. Keep in sync with
 * `src/lib/resources.ts` and `src/lib/guides.ts`.
 */
export type FooterResource = {
  href: string;
  meta: string;
  title: string;
  description: string;
};

export const moreResources: FooterResource[] = [
  {
    href: "/resources/advertising-tracking-setup-2027",
    meta: "Dec 4, 2026 · 12 min",
    title:
      "Advertising Tracking Setup 2027: How to Prepare Your Website for Advertising",
    description:
      "Set up advertising tracking before your first ad: Search Console, Meta Pixel, Conversions API, GA4, UTMs and email, in the order I'd do it.",
  },
  {
    href: "/resources/what-is-narrative-engineering",
    meta: "Oct 6, 2026 · 12 min",
    title: "What is narrative engineering? A founder's guide for tech startups",
    description:
      "Narrative engineering decides the claims a startup should own and proves them where buyers and AI look. What it is, why it matters now, and how it works.",
  },
  {
    href: "/resources/founder-led-marketing-no-one-cares-about-your-product",
    meta: "Oct 29, 2026 · 6 min",
    title:
      "No one cares about your product: how founder-led marketing really works",
    description:
      "No one cares about your product. They care about you and the problem you solve. How founder-led marketing builds trust, plus what to do this week.",
  },
  {
    href: "/resources/how-to-build-your-ai-agent-workforce",
    meta: "Sep 6, 2026 · 22 min",
    title: "How to build your AI Agent workforce",
    description:
      "A guide to building an AI agent workforce for your business, so real jobs keep running when you step away and you get time back without adding payroll.",
  },
];
