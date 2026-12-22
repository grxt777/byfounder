"use client";
import Link from "next/link";
import { createContext, useContext } from "react";
import type { Dict } from "@/lib/dict";
import { withLang, type Lang } from "@/lib/i18n";

type Ctx = { lang: Lang; t: Dict["ui"]; altNav: Dict["ui"]["nav"] }; // altNav: the same labels in the other language, for Fit
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ lang, t, altNav, children }: Ctx & { children: React.ReactNode }) {
  return <I18nContext.Provider value={{ lang, t, altNav }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n needs I18nProvider");
  return c;
}

/** next/link that keeps the reader in the current language. Pass plain paths ("/pricing"). */
export function LLink({ href, ...props }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link href={withLang(useI18n().lang, href)} {...props} />;
}
