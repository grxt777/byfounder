"use client";
import { useActionState } from "react";
import { requestSponsor, submitStory, type FormState } from "@/app/actions";
import { CATEGORIES } from "@/lib/stories";
import { PACKAGES } from "@/lib/site";

export function SponsorForm() {
  const [st, act, pending] = useActionState<FormState, FormData>(requestSponsor, {});
  if (st.ok) return <p className="ok">{st.ok}</p>;
  return (
    <form className="form form-card" action={act}>
      <div><h3>Book a slot</h3><p className="note" style={{ margin: 0 }}>We reply within one business day.</p></div>
      <div className="two">
        <label>Company<input id="sp-company" name="company" required maxLength={120} /></label>
        <label>Website<input id="sp-site" name="site" type="url" placeholder="https://" /></label>
      </div>
      <label>Work email<input id="sp-email" name="email" type="email" required /></label>
      <label>Package
        <select id="sp-package" name="package">{PACKAGES.map(([n, p]) => <option key={n}>{`${n} · ${p}`}</option>)}</select>
      </label>
      <label>What do you want builders to try?<textarea id="sp-message" name="message" rows={3} maxLength={2000} /></label>
      <input name="hp" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn acc lg block" disabled={pending}>{pending ? "Sending…" : "Send request"}</button>
      {st.error && <p className="err" role="alert">{st.error}</p>}
    </form>
  );
}

export function SubmitForm() {
  const [st, act, pending] = useActionState<FormState, FormData>(submitStory, {});
  if (st.ok) return <p className="ok">{st.ok}</p>;
  return (
    <form className="form form-card" action={act}>
      <div><h3>Tell us about it</h3><p className="note" style={{ margin: 0 }}>Takes about 5 minutes.</p></div>
      <div className="two">
        <label>Name<input id="f-name" name="name" required maxLength={120} /></label>
        <label>Age<input id="f-age" name="age" type="number" min={18} max={26} required /></label>
      </div>
      <label>What did you build?<input id="f-what" name="what" required maxLength={300} placeholder="One sentence" /></label>
      <div className="two">
        <label>Type
          <select id="f-category" name="category">{[...CATEGORIES, "Other"].map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <label>Monthly revenue (USD)<input id="f-mrr" name="mrr" type="number" min={0} required /></label>
      </div>
      <label>Stack<input id="f-stack" name="stack" maxLength={300} placeholder="Next.js, Supabase, Paddle" /></label>
      <label>Where did the first 10 customers come from?<textarea id="f-channel" name="channel" rows={3} maxLength={2000} /></label>
      <label>Email or X handle<input id="f-contact" name="contact" required maxLength={200} /></label>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn acc lg block" disabled={pending}>{pending ? "Sending…" : "Submit story"}</button>
      {st.error && <p className="err" role="alert">{st.error}</p>}
    </form>
  );
}
