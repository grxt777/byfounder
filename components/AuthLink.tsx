"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

// Client-side so every content page can stay statically rendered for SEO.
export default function AuthLink() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  useEffect(() => {
    const sb = supabaseBrowser();
    if (!sb) return setSignedIn(false);
    sb.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => data.subscription.unsubscribe();
  }, []);
  return signedIn ? (
    <Link className="btn ghost sm" href="/account">Account</Link>
  ) : (
    <>
      <Link className="btn text sm login" href="/login">Log in</Link>
      <Link className="btn acc sm" href="/pricing">Get blueprints</Link>
    </>
  );
}
