"use client";
import Link from "next/link";
import { useSignedIn } from "@/lib/useSignedIn";

// Client-side so every content page can stay statically rendered for SEO.
// The header button is secondary: each screen keeps one primary action.
export default function AuthLink() {
  const signedIn = useSignedIn();
  return signedIn ? (
    <Link className="btn ghost sm" href="/account">Account</Link>
  ) : (
    <>
      <Link className="btn text sm login" href="/login">Log in</Link>
      <Link className="btn ghost sm head-cta" href="/pricing">Get blueprints</Link>
    </>
  );
}
