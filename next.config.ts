import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/me",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/about#projects",
        permanent: true,
      },
      {
        source: "/humanizer",
        destination:
          "/resources/how-to-make-ai-writing-sound-human-skill-included",
        permanent: true,
      },
      {
        source: "/how-to-configure-an-ai-sales-agent-guide",
        destination: "/resources/how-to-configure-an-ai-sales-agent-guide",
        permanent: true,
      },
      {
        source: "/resources/systems-over-hustle",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/resources/brand-before-channels",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/resources/ai-agents",
        destination: "/resources/how-to-build-your-ai-agent-workforce",
        permanent: true,
      },
      {
        source: "/resources/grok-bot-vs-openai-dots-vs-claude-duet-2026",
        destination: "/resources/grok-bot-vs-openai-dots-vs-claude-duet-2027",
        permanent: true,
      },
      {
        source: "/resources/distribution-engine",
        destination:
          "/resources/build-a-distribution-engine-the-ultimate-marketing-guide-for-founders",
        permanent: true,
      },
      {
        source: "/resources/brand-dna",
        destination:
          "/resources/build-an-iconic-brand-the-brand-strategy-guide-for-founders",
        permanent: true,
      },
      {
        source: "/resources/iconic-brand",
        destination:
          "/resources/build-an-iconic-brand-the-brand-strategy-guide-for-founders",
        permanent: true,
      },
      {
        source: "/resources/brand-strategy-guide",
        destination:
          "/resources/build-an-iconic-brand-the-brand-strategy-guide-for-founders",
        permanent: true,
      },
      {
        source: "/photos/guides/guide-01-ai-agents.webp",
        destination: "/photos/guides/guide-01-ai-agents.png",
        permanent: true,
      },
      {
        source: "/photos/guides/guide-01-ai-agents.jpg",
        destination: "/photos/guides/guide-01-ai-agents.png",
        permanent: true,
      },
      {
        source: "/photos/guides/guide-03-brand-strategy.webp",
        destination: "/photos/guides/guide-03-brand-strategy.png",
        permanent: true,
      },
      {
        source: "/photos/guides/guide-03-brand-strategy.jpg",
        destination: "/photos/guides/guide-03-brand-strategy.png",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
