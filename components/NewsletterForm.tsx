"use client";
import { useActionState } from "react";
import { subscribeNewsletter, type FormState } from "@/app/actions";
import { useI18n } from "./I18n";
import { Arrow } from "./Icons";

type Props = { source?: "home" | "pricing"; label?: string; autoFocus?: boolean };

export default function NewsletterForm({ source = "home", label, autoFocus }: Props) {
  const { lang, t } = useI18n();
  const [st, act, pending] = useActionState<FormState, FormData>(subscribeNewsletter, {});
  if (st.ok) return <p className="ok" role="status">{st.ok}</p>;
  return (
    <form action={act}>
      <div className="signup">
        <input type="email" name="email" id={`nl-email-${source}`} required placeholder="you@email.com" aria-label={t.email} autoComplete="email" autoFocus={autoFocus} />
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="source" value={source} />
        <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn acc" disabled={pending}>{pending ? t.sending : <>{label ?? t.newsletter.label} <Arrow size={16} /></>}</button>
      </div>
      {st.error && <p className="err" role="alert" style={{ marginTop: 8 }}>{st.error}</p>}
    </form>
  );
}
