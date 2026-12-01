import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://leetcode-quick-slides.vercel.app/sitemap.xml",
  };
}
