import "server-only";
import { plural, type Lang } from "./i18n";
import { STORIES, type Story } from "./stories";
import { STORIES_RU } from "./stories.ru";

// Numbers and dates come from stories.ts, text from the translation.
// A story without a translation falls back to English.
function localize(s: Story, lang: Lang): Story {
  const t = lang === "ru" ? STORIES_RU[s.slug] : undefined;
  if (!t) return s;
  return { ...s, ...t, costs: s.costs.map(([n, v], i) => [t.costs[i] ?? n, v]) };
}

export const getStories = (lang: Lang) => STORIES.map((s) => localize(s, lang));
export const getStory = (slug: string, lang: Lang) => {
  const s = STORIES.find((x) => x.slug === slug);
  return s && localize(s, lang);
};

/** Age as it reads inside a sentence: "22", "22 года". */
export const ageText = (lang: Lang, n: number) => (lang === "ru" ? `${n} ${plural("ru", n, ["год", "года", "лет"])}` : String(n));
