import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// AI crawlers named so the permission is explicit. Search and answer crawlers can cite
// the site; GPTBot, ClaudeBot, Google-Extended and similar also cover model training.
const aiCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "cohere-ai",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", aiCrawlers].map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
