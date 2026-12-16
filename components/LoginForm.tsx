"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Apple, Google } from "./Icons";

export default function LoginForm({ next }: { next: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const sb = supabaseBrowser();
  const redirect = () => `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  const off = () => { setState("error"); setMsg("Sign-in is not connected yet (Supabase keys missing)."); };

  const oauth = async (provider: "google" | "apple") => {
    if (!sb) return off();
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: redirect() } });
    if (error) { setState("error"); setMsg(error.message); }
  };

  const magic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sb) return off();
    setState("sending");
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect() } });
    if (error) { setState("error"); setMsg(error.message); } else setState("sent");
  };

  return (
    <>
      <button className="btn ghost block" onClick={() => oauth("google")}><Google /> Continue with Google</button>
      <button className="btn ghost block" onClick={() => oauth("apple")}><Apple /> Continue with Apple</button>
      <div className="or">or with email</div>
      {state === "sent" ? (
        <p className="ok">Check {email} for a sign-in link.</p>
      ) : (
        <form className="form" onSubmit={magic}>
          <input id="login-email" type="email" required autoComplete="email" placeholder="you@email.com" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn acc block" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Email me a sign-in link"}</button>
        </form>
      )}
      {state === "error" && <p className="err">{msg}</p>}
    </>
  );
}
