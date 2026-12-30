import type { MetadataRoute } from "next";

const AI_AND_SEARCH_BOTS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AI_AND_SEARCH_BOTS.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: "https://the-creative-brain-academy.vercel.app/sitemap.xml",
    host: "https://the-creative-brain-academy.vercel.app",
  };
}
