"use client";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// The glass header takes light or dark ink from the section passing under it,
// and gets denser once the page is scrolled so the menu stays readable.
export default function HeaderTone() {
  const ref = useRef<HTMLSpanElement>(null);
  const path = usePathname();
  useIsoLayoutEffect(() => {
    const top = ref.current?.closest<HTMLElement>(".top");
    if (!top) return;
    const dark = Array.from(document.querySelectorAll<HTMLElement>("main > section.dark"));
    let raf = 0;
    const read = () => {
      raf = 0;
      const h = top.getBoundingClientRect(), y = h.top + h.height / 2;
      const over = dark.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
      top.dataset.scrolled = String(scrollY > 24);
      top.dataset.tone = over ? "dark" : "page";
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, [path]);
  return <span ref={ref} hidden />;
}
