import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Everything is open to every crawler. The AI ones are named so the permission is explicit.
const answerEngines = [
  // These find and quote pages when someone asks ChatGPT, Claude or Perplexity a question
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];
const modelTraining = [
  // These collect text for training AI models. Blocking them would not affect search results.
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "cohere-ai",
];

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", answerEngines, modelTraining].map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
