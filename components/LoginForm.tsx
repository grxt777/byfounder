"use client";
import { useState } from "react";
import { fill } from "@/lib/i18n";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useI18n } from "./I18n";
import { Apple, Google } from "./Icons";

export default function LoginForm({ next }: { next: string }) {
  const { lang, t } = useI18n();
  const fail = (m: string) => { setState("error"); setMsg(lang === "en" ? m : t.login.fail); }; // Supabase errors are in English
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const sb = supabaseBrowser();
  const redirect = () => `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  const off = () => { setState("error"); setMsg(t.login.off); };

  const oauth = async (provider: "google" | "apple") => {
    if (!sb) return off();
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: redirect() } });
    if (error) fail(error.message);
  };

  const magic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sb) return off();
    setState("sending");
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect() } });
    if (error) fail(error.message);
    else setState("sent");
  };

  return (
    <>
      <button className="btn ghost block" onClick={() => oauth("google")}><Google /> {t.login.google}</button>
      <button className="btn ghost block" onClick={() => oauth("apple")}><Apple /> {t.login.apple}</button>
      <div className="or">{t.login.or}</div>
      {state === "sent" ? (
        <p className="ok">{fill(t.login.sent, { email })}</p>
      ) : (
        <form className="form" onSubmit={magic}>
          <input id="login-email" type="email" required autoComplete="email" placeholder="you@email.com" aria-label={t.email} value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn acc block" disabled={state === "sending"}>{state === "sending" ? t.sending : t.login.submit}</button>
        </form>
      )}
      {state === "error" && <p className="err">{msg}</p>}
    </>
  );
}
