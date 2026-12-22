"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { LANGS, LANG_COOKIE, stripLang, withLang, type Lang } from "@/lib/i18n";
import { justSwitchedLang, langSwitch } from "@/lib/lang-switch";
import { useI18n } from "./I18n";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const hrefFor = (to: Lang) => withLang(to, stripLang(window.location.pathname)) + window.location.search + window.location.hash;

// Loads the same page in the other language and cross-fades from the old text
// straight to the new one (View Transitions), so the background never blinks.
// Browsers without that API swap the text at once. Timing: globals.css.
export default function LangSwitch() {
  const { lang, t } = useI18n();
  const router = useRouter();
  const path = usePathname();

  // Have the translation ready before the click, so the switch is instant on phones too.
  useEffect(() => {
    const id = setTimeout(() => router.prefetch(hrefFor(lang === "en" ? "ru" : "en")), 600);
    return () => clearTimeout(id);
  }, [router, path, lang]);

  // The translated page is in place: entrance animations stay finished, and the fade may start.
  useIsoLayoutEffect(() => {
    // Also when the page came too late for the fade: the entrance must not replay.
    if (justSwitchedLang()) document.documentElement.dataset.still = "";
    if (!langSwitch.done) return;
    langSwitch.done();
    langSwitch.done = null;
  }, [lang]);

  const go = (to: Lang) => {
    if (to === lang || langSwitch.done) return;
    document.cookie = `${LANG_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
    langSwitch.at = performance.now();
    const swap = () => new Promise<void>((resolve) => {
      langSwitch.done = resolve;
      router.push(hrefFor(to), { scroll: false });
      // Never hold the page if the request is slow or fails.
      setTimeout(() => { if (langSwitch.done === resolve) { langSwitch.done = null; resolve(); } }, 2000);
    });
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(swap);
    else void swap();
  };

  return (
    <div className="lang" role="group" aria-label={t.nav.language} data-lang={lang}>
      <i className="thumb" aria-hidden="true" />
      {LANGS.map((l) => (
        <button
          key={l} type="button" lang={l} aria-pressed={lang === l} style={{ viewTransitionName: `lang-${l}` } as React.CSSProperties}
          aria-label={l === "en" ? "English" : "Русский"}
          onClick={() => go(l)} onPointerEnter={() => l !== lang && router.prefetch(hrefFor(l))} onFocus={() => l !== lang && router.prefetch(hrefFor(l))}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
