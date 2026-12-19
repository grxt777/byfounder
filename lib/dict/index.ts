// Server-side only: client components get the `ui` part through useI18n().
import { toLang, type Lang } from "@/lib/i18n";
import en, { type Dict } from "./en";
import ru from "./ru";

export type { Dict };
const DICTS: Record<Lang, Dict> = { en, ru };
export const getDict = (lang: Lang) => DICTS[lang];

export type LangParams = { params: Promise<{ lang: string }> };
export async function pageLang(params: Promise<{ lang: string }>) {
  const lang = toLang((await params).lang);
  return { lang, d: getDict(lang) };
}
