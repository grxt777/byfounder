"use client";
import { useEffect, useRef, useState } from "react";
import { justSwitchedLang } from "@/lib/lang-switch";
import { short, usd } from "@/lib/stories";

type Kind = "usd" | "short" | "int";
const fmt = (n: number, kind: Kind) => (kind === "usd" ? usd(n) : kind === "short" ? short(n) : String(Math.round(n)));

// Renders the final number on the server (good for SEO and no-JS), then counts
// up from zero the first time it scrolls into view. Skipped with reduced motion.
export default function CountUp({ value, kind = "int", duration = 1200 }: { value: number; kind?: Kind; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || justSwitchedLang() || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - t0) / duration));
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(p < 1 ? value * eased : value);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setShown(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);
  return (
    <span ref={ref}>{fmt(shown, kind)}</span>
  );
}
