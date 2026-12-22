"use client";
import Fit from "./Fit";
import { LLink as Link, useI18n } from "./I18n";
import { useSignedIn } from "@/lib/useSignedIn";

// Client-side so every content page can stay statically rendered for SEO.
// The header button is secondary: each screen keeps one primary action.
export default function AuthLink() {
  const { t: { nav }, altNav } = useI18n();
  const signedIn = useSignedIn();
  return signedIn ? (
    <Link className="btn ghost sm" href="/account"><Fit alt={altNav.account}>{nav.account}</Fit></Link>
  ) : (
    <>
      <Link className="btn text sm login" href="/login"><Fit alt={altNav.login}>{nav.login}</Fit></Link>
      <Link className="btn ghost sm head-cta" href="/pricing"><Fit alt={altNav.cta}>{nav.cta}</Fit></Link>
    </>
  );
}
