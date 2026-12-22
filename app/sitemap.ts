import type { MetadataRoute } from "next";
import { LANGS, withLang, type Lang } from "@/lib/i18n";
import { STORIES } from "@/lib/stories";
import { SITE } from "@/lib/site";

// Every page is listed once per language, and each entry points to its translations.
const url = (lang: Lang, path: string) => SITE.url + (lang === "en" && path === "/" ? "" : withLang(lang, path));
const entries = (path: string, rest: Omit<MetadataRoute.Sitemap[number], "url">): MetadataRoute.Sitemap =>
  LANGS.map((lang) => ({
    url: url(lang, path),
    ...rest,
    alternates: { languages: { en: url("en", path), ru: url("ru", path), "x-default": url("en", path) } },
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/track-record", "/pricing", "/sponsors", "/submit"].flatMap((p) => entries(p, { changeFrequency: "weekly", priority: p === "/" ? 1 : 0.6 })),
    ...STORIES.flatMap((s) => entries(`/stories/${s.slug}`, { lastModified: s.published, changeFrequency: "monthly", priority: 0.8 })),
  ];
}
