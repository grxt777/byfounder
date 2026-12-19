"use client";
import { LLink as Link, useI18n } from "./I18n";
import { useSignedIn } from "@/lib/useSignedIn";

// Client-side so every content page can stay statically rendered for SEO.
// The header button is secondary: each screen keeps one primary action.
export default function AuthLink() {
  const { nav } = useI18n().t;
  const signedIn = useSignedIn();
  return signedIn ? (
    <Link className="btn ghost sm" href="/account">{nav.account}</Link>
  ) : (
    <>
      <Link className="btn text sm login" href="/login">{nav.login}</Link>
      <Link className="btn ghost sm head-cta" href="/pricing">{nav.cta}</Link>
    </>
  );
}
