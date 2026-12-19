"use client";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { LANGS, LANG_COOKIE, stripLang, withLang, type Lang } from "@/lib/i18n";
import { langSwitch } from "@/lib/lang-switch";
import { useI18n } from "./I18n";

const FADE = 160; // keep in step with .lang-switching in globals.css
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const root = () => document.documentElement.classList;
const hrefFor = (to: Lang) => withLang(to, stripLang(window.location.pathname)) + window.location.search + window.location.hash;

// Fades the text out, loads the same page in the other language without a
// reload or a scroll jump, then fades the new text in.
export default function LangSwitch() {
  const { lang, t } = useI18n();
  const router = useRouter();
  const [target, setTarget] = useState<Lang>(lang);

  // Runs when the new language is on the page. The class is put back first,
  // because React may reset <html> attributes when the layout changes.
  useIsoLayoutEffect(() => {
    setTarget(lang);
    if (!langSwitch.active) return;
    root().add("lang-switching");
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => { langSwitch.active = false; root().remove("lang-switching"); });
    });
    return () => { cancelAnimationFrame(a); cancelAnimationFrame(b); };
  }, [lang]);

  const go = (to: Lang) => {
    if (to === target) return;
    setTarget(to);
    document.cookie = `${LANG_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
    const href = hrefFor(to);
    router.prefetch(href);
    langSwitch.active = true;
    langSwitch.at = performance.now();
    root().add("lang-switching");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => router.push(href, { scroll: false }), still ? 0 : FADE);
    // Never leave the page invisible if the request fails.
    setTimeout(() => { langSwitch.active = false; root().remove("lang-switching"); }, 4000);
  };

  return (
    <div className="lang" role="group" aria-label={t.nav.language} data-lang={target}>
      {LANGS.map((l) => (
        <button
          key={l} type="button" lang={l} aria-pressed={target === l}
          aria-label={l === "en" ? "English" : "Русский"}
          onClick={() => go(l)} onPointerEnter={() => l !== lang && router.prefetch(hrefFor(l))}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
