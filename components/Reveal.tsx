"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades in elements marked with data-reveal as they scroll into view.
// Content is visible without JS and with prefers-reduced-motion (see globals.css).
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("in"));
    // Whatever is already on screen stays visible, so nothing blinks on load.
    for (const el of els) if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => !el.classList.contains("in") && io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
