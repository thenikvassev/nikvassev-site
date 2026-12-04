import type { ComponentType } from "react";

import { PostBody as aiRecommendBody } from "./how-to-get-ai-to-recommend-your-business-over-your-competitors";
import { PostBody as narrativeEngineeringBody } from "./what-is-narrative-engineering";
import { PostBody as prRetainerBody } from "./when-a-pr-retainer-stops-moving-the-needle";
import { PostBody as geoVsSeoBody } from "./geo-vs-seo-misses-the-real-gap";
import { PostBody as humanizerBody } from "./how-to-make-ai-writing-sound-human-skill-included";
import { PostBody as aiSearchRewardsBody } from "./what-ai-search-actually-rewards";
import { PostBody as linkedinBody } from "./the-reason-your-linkedin-isn-t-growing-has-nothing-to-do-with-your-content";
import { PostBody as foundationBody } from "./the-missing-foundation-that-s-killing-your-marketing";
import { PostBody as briefingBody } from "./how-to-build-a-daily-briefing-system-with-ai";
import { PostBody as brandAlignedBody } from "./why-brand-aligned-marketing-wins";
import { PostBody as aeoBody } from "./how-to-rank-on-ai-search-in-2026-the-aeo-playbook-for-founders";
import { PostBody as founderLedBody } from "./founder-led-marketing-no-one-cares-about-your-product";
import { PostBody as gscAiReportsBody } from "./how-to-read-googles-new-ai-reports-in-search-console";
import { PostBody as advertisingTrackingBody } from "./advertising-tracking-setup-2027";

export const postBodies: Record<string, ComponentType> = {
  "advertising-tracking-setup-2027": advertisingTrackingBody,
  "how-to-read-googles-new-ai-reports-in-search-console": gscAiReportsBody,
  "how-to-get-ai-to-recommend-your-business-over-your-competitors": aiRecommendBody,
  "founder-led-marketing-no-one-cares-about-your-product": founderLedBody,
  "what-is-narrative-engineering": narrativeEngineeringBody,
  "when-a-pr-retainer-stops-moving-the-needle": prRetainerBody,
  "geo-vs-seo-misses-the-real-gap": geoVsSeoBody,
  "how-to-make-ai-writing-sound-human-skill-included": humanizerBody,
  "what-ai-search-actually-rewards": aiSearchRewardsBody,
  "the-reason-your-linkedin-isn-t-growing-has-nothing-to-do-with-your-content": linkedinBody,
  "the-missing-foundation-that-s-killing-your-marketing": foundationBody,
  "how-to-build-a-daily-briefing-system-with-ai": briefingBody,
  "why-brand-aligned-marketing-wins": brandAlignedBody,
  "how-to-rank-on-ai-search-in-2026-the-aeo-playbook-for-founders": aeoBody,
};

