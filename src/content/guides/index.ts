import type { ComponentType } from "react";
import { GuideBody as aiAgentsBody } from "./ai-agents";
import { GuideBody as salesAgentBody } from "./ai-sales-agent";
import { GuideBody as brandStrategyBody } from "./build-an-iconic-brand";
import { GuideBody as distributionEngineBody } from "./distribution-engine";
import { GuideBody as marketToAgentsBody } from "./market-to-ai-agents";
import { GuideBody as signalSellingBody } from "./signal-based-selling";
import { GuideBody as agentComparisonBody } from "./grok-bot-vs-openai-dots-vs-claude-duet-2026";

export const guideBodies: Record<string, ComponentType> = {
  "how-to-build-your-ai-agent-workforce": aiAgentsBody,
  "build-a-distribution-engine-the-ultimate-marketing-guide-for-founders":
    distributionEngineBody,
  "build-an-iconic-brand-the-brand-strategy-guide-for-founders":
    brandStrategyBody,
  "how-to-configure-an-ai-sales-agent-guide": salesAgentBody,
  "how-to-market-to-ai-agents": marketToAgentsBody,
  "signal-based-selling-for-startups": signalSellingBody,
  "grok-bot-vs-openai-dots-vs-claude-duet-2026": agentComparisonBody,
};
