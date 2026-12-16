"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu } from "./Icons";

export default function MobileMenu({ links }: { links: readonly (readonly [string, string])[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [path]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) ref.current.open = false; };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <details className="menu" ref={ref}>
      <summary aria-label="Menu"><Menu size={18} /></summary>
      <nav aria-label="Mobile" onClick={() => ref.current && (ref.current.open = false)}>
        {links.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
        <Link href="/login">Log in</Link>
      </nav>
    </details>
  );
}
