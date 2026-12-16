"use client";
import { useActionState } from "react";
import { subscribeNewsletter, type FormState } from "@/app/actions";
import { Arrow } from "./Icons";

export default function NewsletterForm() {
  const [st, act, pending] = useActionState<FormState, FormData>(subscribeNewsletter, {});
  if (st.ok) return <p className="ok">{st.ok}</p>;
  return (
    <form action={act}>
      <div className="signup">
        <input type="email" name="email" id="nl-email" required placeholder="you@email.com" aria-label="Email" autoComplete="email" />
        <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn acc" disabled={pending}>{pending ? "Subscribing…" : <>Get free stories <Arrow size={16} /></>}</button>
      </div>
      {st.error && <p className="err" style={{ marginTop: 8 }}>{st.error}</p>}
    </form>
  );
}
