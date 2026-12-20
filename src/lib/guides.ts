export type GuideTocItem = {
  id: string;
  label: string;
};

export type LongGuide = {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  date: string;
  readingMinutes: number;
  cover: string;
  coverAlt: string;
  /** Lean 1200x630 share image. Keep `cover` as the on-page hero. */
  ogImage: string;
  href: string;
  toc: GuideTocItem[];
  /** Preview only: noindex, and left out of the sitemap. Remove to publish. */
  noindex?: boolean;
  /** Guide footer primary CTA. Defaults to Guide IQ plus the newsletter. */
  footerCta?: "newsletter";
};

export const longGuides: LongGuide[] = [
  {
    slug: "how-to-build-your-ai-agent-workforce",
    title: "How to build your AI Agent workforce",
    excerpt:
      "Grok Bot lets you hire named AI teammates. Each one has a job, a memory, and access to your real systems. You talk to them the way you talk to an employee. They keep working after you close the laptop.",
    description:
      "A guide to building an AI agent workforce for your business, so real jobs keep running when you step away and you get time back without adding payroll.",
    date: "2026-09-06",
    readingMinutes: 22,
    cover: "/photos/guides/guide-01-ai-agents.png",
    coverAlt: "Guide cover: How to build your AI Agent workforce",
    ogImage: "/og/guide-01-ai-agents.jpg",
    href: "/resources/how-to-build-your-ai-agent-workforce",
    toc: [
      { id: "who-should-use-this", label: "Who this is for" },
      { id: "what-is-an-agent", label: "What is an agent" },
      { id: "llm-vs-agent", label: "LLM vs agent" },
      { id: "what-you-get", label: "What you get" },
      { id: "setup", label: "Setup" },
      { id: "jobs-first", label: "Jobs first" },
      { id: "jobs", label: "Job cards" },
      { id: "when-to-add", label: "When to add" },
      { id: "ship-software", label: "Ship software" },
      { id: "tools", label: "Tools" },
      { id: "feed-them", label: "What you feed them" },
      { id: "repeats", label: "Repeats" },
      { id: "keep-it-human", label: "Keep it human" },
      { id: "humanizer", label: "Humanizer" },
      { id: "teammates", label: "Teammates" },
      { id: "why-this-matters", label: "Why this matters" },
    ],
  },
  {
    slug: "build-a-distribution-engine-the-ultimate-marketing-guide-for-founders",
    title: "Build a distribution engine: the ultimate marketing guide for founders",
    excerpt:
      "This guide is how sophisticated founders build a distribution engine when creation is cheap, attention is short and buyers are careful with every dollar. It is written for people building real companies who already can ship and need a repeatable way to get customers. Another content calendar will leave you busy and under-learned. What you need is a clear market, a clear differentiator, a map of where those buyers actually show up, a short list of playbooks and tools sized to budget and team, then real campaigns with dates and kill criteria.",
    description:
      "How sophisticated founders build a distribution engine when creation is cheap, attention is short and buyers are careful. Lock market and differentiation, map reach, then run campaign-based playbooks.",
    date: "2026-09-07",
    readingMinutes: 16,
    cover: "/photos/guides/guide-02-growth-marketing.png",
    coverAlt: "Guide cover: Build a distribution engine",
    ogImage: "/og/guide-02-growth-marketing.jpg",
    href: "/resources/build-a-distribution-engine-the-ultimate-marketing-guide-for-founders",
    toc: [
      { id: "what-changed", label: "What changed" },
      { id: "attention", label: "Attention" },
      { id: "how-to-play", label: "How to play" },
      { id: "five-choices", label: "Five choices" },
      { id: "process", label: "The process" },
      { id: "wasting-time", label: "Wasting time" },
      { id: "playbook-menu", label: "Playbook menu" },
      { id: "default-five", label: "Default five" },
      { id: "meta-2026", label: "Meta in 2026" },
      { id: "keys-to-paid", label: "Keys to paid" },
      { id: "do-today", label: "Do this today" },
      { id: "how-you-know", label: "How you know" },
      { id: "why-this-matters", label: "Why this matters" },
    ],
  },
  {
    slug: "build-an-iconic-brand-the-brand-strategy-guide-for-founders",
    title: "Build an iconic brand: the brand strategy guide for founders",
    excerpt:
      "Brand is a measurable growth engine in 2026. In an AI-saturated market, tactical execution got cheap and distinctiveness got rare. The founders who win lock a clear position, consistent expression, and emotional differentiation that compounds, then stamp it as Brand DNA so people and AI work from one consistent version of the truth. This guide is how you build that Brand DNA document in one sitting: a practical worksheet with the 2026 why woven in through cited sources.",
    description:
      "How founders lock Brand DNA so people and AI work from one consistent version of the truth. Position, voice, proof, and channel rules in one stamped file.",
    date: "2026-09-07",
    readingMinutes: 22,
    cover: "/photos/guides/guide-03-brand-strategy.png",
    coverAlt: "Guide cover: Build an iconic brand — a mark people remember",
    ogImage: "/og/guide-03-brand-strategy.jpg",
    href: "/resources/build-an-iconic-brand-the-brand-strategy-guide-for-founders",
    toc: [
      { id: "why-brand-2026", label: "Why brand in 2026" },
      { id: "five-decisions", label: "Five decisions" },
      { id: "what-brand-dna-is", label: "What Brand DNA is" },
      { id: "why-dna-matters", label: "Why DNA matters" },
      { id: "walk-away-with", label: "What you walk away with" },
      { id: "how-to-use", label: "How to use this" },
      { id: "company-foundation", label: "Company foundation" },
      { id: "target-market", label: "Target market" },
      { id: "personality-voice", label: "Personality and voice" },
      { id: "proof-hierarchy", label: "Proof hierarchy" },
      { id: "messaging", label: "Messaging" },
      { id: "channel-guidelines", label: "Channel guidelines" },
      { id: "load-into-ai", label: "Load into AI" },
      { id: "ai-instructions", label: "AI instructions" },
      { id: "test-refine", label: "Test and refine" },
      { id: "stamp-the-story", label: "Stamp the story" },
    ],
  },
  {
    slug: "how-to-configure-an-ai-sales-agent-guide",
    title: "How to Configure an AI Sales Agent 2026 Guide",
    excerpt:
      "Most founder's GTM motion has multiple tools, manual processes, and an old-school CRM that sucks up hours a week to keep on track. For solopreneurs, agency owners, and B2B SaaS companies, the founder does the sales in the early stage, and new opportunities must fill the calendar for the company to succeed.",
    description:
      "How to configure a Grok Bot sales agent: a job card, Basho cold notes, two prospecting lanes, and a founder gate on every send.",
    date: "2026-09-24",
    readingMinutes: 18,
    cover: "/photos/guides/guide-04-ai-sales-agent.jpg",
    coverAlt: "Guide cover: How to Configure an AI Sales Agent",
    ogImage: "/og/guide-04-ai-sales-agent.jpg",
    href: "/resources/how-to-configure-an-ai-sales-agent-guide",
    toc: [
      { id: "agent-vs-llm", label: "Agent vs LLM" },
      { id: "what-it-owns", label: "What the agent owns" },
      { id: "two-lanes", label: "Two cold prospecting lanes" },
      { id: "basho", label: "How Basho emails work" },
      { id: "skills", label: "Skills to install" },
      { id: "routines", label: "Routines to schedule" },
      { id: "tools", label: "AI Sales Agent Tools" },
      { id: "setup", label: "Setup on Grok Bot" },
      { id: "what-you-approve", label: "What the founder still approves" },
      { id: "conclusion", label: "What you walk away with" },
    ],
  },
  {
    slug: "how-to-market-to-ai-agents",
    title: "How to Market to AI Agents (2026)",
    excerpt: "",
    description:
      "AI agents now shortlist companies for buyers. Here's how I get companies recommended by ChatGPT, Claude and other agents, step by step.",
    date: "2026-10-20",
    readingMinutes: 12,
    cover: "/photos/guides/guide-how-to-market-to-ai-agents.jpg",
    coverAlt:
      "Cream card on a dark green grid titled How to Market to AI Agents, with a 2026 label and a stack of pages",
    ogImage: "/og/guide-how-to-market-to-ai-agents.jpg",
    href: "/resources/how-to-market-to-ai-agents",
    toc: [
      { id: "what-changed-when-ai-moved-to-agents", label: "What changed" },
      {
        id: "how-an-agent-decides-who-to-recommend",
        label: "How an agent decides",
      },
      {
        id: "step-1-map-the-questions-an-agent-is-answering",
        label: "Map the questions",
      },
      {
        id: "step-2-make-your-website-machine-readable",
        label: "Machine readable",
      },
      {
        id: "step-3-gather-reviews-that-prove-youre-legitimate",
        label: "Reviews",
      },
      {
        id: "step-4-tell-a-story-specific-enough-to-get-picked",
        label: "Specific story",
      },
      {
        id: "step-5-publish-fair-comparisons-and-how-tos",
        label: "Comparisons",
      },
      {
        id: "step-6-earn-media-coverage-that-makes-agents-trust-you",
        label: "Media coverage",
      },
      { id: "your-checklist-for-this-week", label: "Checklist" },
      { id: "when-this-wont-work", label: "Won't work" },
      { id: "where-this-leaves-you", label: "Where this leaves you" },
    ],
  },
  {
    slug: "signal-based-selling-for-startups",
    title:
      "Signal-Based Selling for Startups: How to Reach Buyers the Week They Need You",
    excerpt: "",
    description:
      "Same-day outreach on a buying signal got a 21.3% reply rate in lemlist data, against 8.1% after a week. How to spot buying signals and reach buyers the week they need you.",
    date: "2026-11-23",
    readingMinutes: 25,
    cover: "/photos/guides/guide-signal-based-selling.jpg",
    coverAlt:
      "Cream card on a dark green grid titled Signal-Based Selling for Startups, with a Sales tape label",
    ogImage: "/og/guide-signal-based-selling.jpg",
    href: "/resources/signal-based-selling-for-startups",
    toc: [
      {
        id: "signal-based-selling-the-key-facts",
        label: "Key facts",
      },
      {
        id: "what-is-signal-based-selling",
        label: "What it is",
      },
      {
        id: "how-is-signal-based-selling-different-from-intent-data",
        label: "Signals vs intent",
      },
      {
        id: "why-does-timing-beat-volume-in-startup-outbound",
        label: "Timing vs volume",
      },
      {
        id: "which-trigger-events-should-a-startup-track",
        label: "Triggers to track",
      },
      {
        id: "where-do-you-find-trigger-events-without-paid-data",
        label: "Where to find them",
      },
      {
        id: "how-do-you-decide-which-signals-to-act-on",
        label: "Which to act on",
      },
      {
        id: "which-other-buying-signals-are-worth-watching",
        label: "Other signals",
      },
      {
        id: "what-should-a-trigger-email-say",
        label: "The email",
      },
      {
        id: "how-do-you-check-who-ai-recommends-before-you-write",
        label: "The AI check",
      },
      {
        id: "how-do-you-turn-a-signal-into-a-daily-routine",
        label: "Daily routine",
      },
      {
        id: "how-many-follow-ups-should-you-send",
        label: "Follow-ups",
      },
      {
        id: "how-do-you-measure-whether-a-play-is-working",
        label: "Scorecard",
      },
      {
        id: "what-does-a-full-set-of-signal-based-selling-plays-look-like",
        label: "Five plays",
      },
      {
        id: "when-does-signal-based-selling-not-work",
        label: "Won't work",
      },
      {
        id: "who-i-quoted-in-this-guide",
        label: "Who I quoted",
      },
      {
        id: "frequently-asked-questions",
        label: "FAQ",
      },
      {
        id: "where-this-leaves-you",
        label: "Where this leaves you",
      },
    ],
  },
  {
    slug: "grok-bot-vs-openai-dots-vs-claude-duet-2026",
    title:
      "Grok Bot vs. OpenAI Dots vs. Claude Duet: 2026 AI Agent Comparison Guide",
    excerpt: "",
    description:
      "Grok Bot, OpenAI Dots and Claude Duet compared side by side: how each always-on agent works, where it fits, and which one to start with.",
    date: "2026-12-20",
    readingMinutes: 11,
    cover: "/photos/guides/guide-grok-bot-vs-openai-dots-vs-claude-duet-2026.jpg",
    coverAlt:
      "Comparison graphic titled Grok Bot vs. Dots vs. Claude Duet: The 2026 AI Agent Map",
    ogImage: "/og/guide-grok-bot-vs-openai-dots-vs-claude-duet-2026.jpg",
    href: "/resources/grok-bot-vs-openai-dots-vs-claude-duet-2026",
    footerCta: "newsletter",
    toc: [
      {
        id: "what-do-grok-bot-openai-dots-and-claude-duet-actually-have-in-common",
        label: "In common",
      },
      {
        id: "how-do-the-three-compare-side-by-side",
        label: "Side by side",
      },
      {
        id: "why-is-grok-bot-my-pick-for-running-a-business",
        label: "Why Grok Bot",
      },
      {
        id: "when-is-openai-dots-the-better-choice",
        label: "OpenAI Dots",
      },
      {
        id: "when-does-claude-duet-make-more-sense",
        label: "Claude Duet",
      },
      { id: "which-one-should-you-pick", label: "Which to pick" },
      {
        id: "where-do-people-go-wrong-with-always-on-agents",
        label: "Mistakes",
      },
      { id: "who-should-skip-this-comparison", label: "Who should skip" },
      { id: "what-should-you-try-this-week", label: "This week" },
      { id: "sources", label: "Sources" },
    ],
  },
];

export function getGuide(slug: string): LongGuide | undefined {
  return longGuides.find((guide) => guide.slug === slug);
}
