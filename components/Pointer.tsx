"use client";
import { useEffect } from "react";

// Tells glowing surfaces where the cursor is: --mx and --my, in px from their corner.
export default function Pointer() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let raf = 0, e: PointerEvent | null = null;
    const paint = () => {
      raf = 0;
      let el = (e?.target as Element | null)?.closest?.<HTMLElement>("[data-glow], .btn.acc");
      while (e && el) {
        const r = el.getBoundingClientRect();
        const z = (el as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom || 1; // the page is zoomed on big monitors
        el.style.setProperty("--mx", `${Math.round((e.clientX - r.left) / z)}px`);
        el.style.setProperty("--my", `${Math.round((e.clientY - r.top) / z)}px`);
        el = el.parentElement?.closest<HTMLElement>("[data-glow]");
      }
    };
    const move = (ev: PointerEvent) => { e = ev; raf ||= requestAnimationFrame(paint); };
    addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); };
  }, []);
  return null;
}
