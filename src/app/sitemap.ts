import type { MetadataRoute } from "next";
import { getContentIndex } from "@/lib/content/loader";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://leetcode-quick-slides.vercel.app";
  const { patterns, problems } = getContentIndex();
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/catalog`, changeFrequency: "weekly", priority: 0.7 },
    ...patterns.map((pattern) => ({
      url: `${base}/patterns/${pattern.slug}`,
      changeFrequency: "monthly" as const,
      priority: 1,
    })),
    ...problems.map((problem) => ({
      url: `${base}/problems/${problem.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
