// Languages. English lives at the plain URLs (/pricing), Russian under /ru
// (/ru/pricing). middleware.ts maps the plain URLs to app/[lang] with lang=en.
export const LANGS = ["en", "ru"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_COOKIE = "lang";

export const isLang = (x: unknown): x is Lang => (LANGS as readonly unknown[]).includes(x);
export const toLang = (x: unknown): Lang => (isLang(x) ? x : "en");

/** URL of `path` in a language: ("ru", "/pricing") -> "/ru/pricing". */
export const withLang = (lang: Lang, path: string) => {
  if (lang === "en") return path;
  return `/${lang}${path.startsWith("/#") ? path.slice(1) : path === "/" ? "" : path}`;
};

/** Path without its language prefix: "/ru/pricing" -> "/pricing". */
export const stripLang = (path: string) => path.replace(/^\/(?:en|ru)(?=\/|$)/, "") || "/";

/** Which language a site path belongs to. */
export const langOfPath = (path: string): Lang => (/^\/ru(?=[/?#]|$)/.test(path) ? "ru" : "en");

/** Fills {placeholders}: fill("Hi {name}", { name: "Ann" }). */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

/** Picks a plural form. Forms are [one, few, many]; English only uses one and many. */
export const plural = (lang: Lang, n: number, [one, few, many]: readonly [string, string, string]) => {
  const r = new Intl.PluralRules(lang).select(n);
  return r === "one" ? one : r === "few" ? few : many;
};

export const locale = (lang: Lang) => (lang === "ru" ? "ru-RU" : "en-US");

/** Canonical URL plus hreflang links for a page that exists in every language. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: withLang(lang, path),
  languages: { en: path, ru: withLang("ru", path), "x-default": path },
});
