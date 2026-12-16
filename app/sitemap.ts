import type { MetadataRoute } from "next";
import { STORIES } from "@/lib/stories";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/pricing", "/sponsors", "/submit"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.6,
  }));
  const stories = STORIES.map((s) => ({
    url: `${SITE.url}/stories/${s.slug}`,
    lastModified: s.published,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...stories];
}
