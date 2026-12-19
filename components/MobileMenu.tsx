"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSignedIn } from "@/lib/useSignedIn";
import { Menu } from "./Icons";

export default function MobileMenu({ links }: { links: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const path = usePathname();
  const signedIn = useSignedIn();

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
        <Menu size={18} />
      </button>
      {/* Portal: the sticky header uses backdrop-filter, which would trap fixed children inside it. */}
      {mounted && createPortal(
        <>
          <div className="scrim" onClick={close} aria-hidden="true" />
          <nav id="mobile-menu" className="sheet" aria-label="Mobile" aria-hidden={!open} inert={!open}>
            {links.map(([h, l], i) => <Link key={h} href={h} onClick={close} style={{ ["--i" as string]: i }}>{l}</Link>)}
            <hr />
            {signedIn ? (
              <Link href="/account" onClick={close} style={{ ["--i" as string]: links.length }}>Account</Link>
            ) : (
              <>
                <Link href="/login" onClick={close} style={{ ["--i" as string]: links.length }}>Log in</Link>
                <Link className="btn acc block" href="/pricing" onClick={close}>Get blueprints</Link>
              </>
            )}
          </nav>
        </>,
        document.body,
      )}
    </>
  );
}
