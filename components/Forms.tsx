"use client";
import { useActionState } from "react";
import { requestSponsor, submitStory, type FormState } from "@/app/actions";
import { CATEGORIES } from "@/lib/stories";
import { useI18n } from "./I18n";
import { PACKAGES } from "@/lib/site";

export function SponsorForm() {
  const [st, act, pending] = useActionState<FormState, FormData>(requestSponsor, {});
  const { lang, t } = useI18n();
  const f = t.sponsorForm;
  if (st.ok) return <p className="ok">{st.ok}</p>;
  return (
    <form className="form form-card" action={act}>
      <input type="hidden" name="lang" value={lang} />
      <div><h3>{f.title}</h3><p className="note" style={{ margin: 0 }}>{f.note}</p></div>
      <div className="two">
        <label>{f.company}<input id="sp-company" name="company" required maxLength={120} /></label>
        <label>{f.site}<input id="sp-site" name="site" type="url" placeholder="https://" /></label>
      </div>
      <label>{f.email}<input id="sp-email" name="email" type="email" required /></label>
      <label>{f.package}
        <select id="sp-package" name="package">{PACKAGES.map(([n, p], i) => <option key={n} value={`${n} · ${p}`}>{`${t.packages[i][0]} · ${p}`}</option>)}</select>
      </label>
      <label>{f.message}<textarea id="sp-message" name="message" rows={3} maxLength={2000} /></label>
      <input name="hp" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn acc lg block" disabled={pending}>{pending ? t.sending : f.submit}</button>
      {st.error && <p className="err" role="alert">{st.error}</p>}
    </form>
  );
}

export function SubmitForm() {
  const [st, act, pending] = useActionState<FormState, FormData>(submitStory, {});
  const { lang, t } = useI18n();
  const f = t.submitForm;
  if (st.ok) return <p className="ok">{st.ok}</p>;
  return (
    <form className="form form-card" action={act}>
      <input type="hidden" name="lang" value={lang} />
      <div><h3>{f.title}</h3><p className="note" style={{ margin: 0 }}>{f.note}</p></div>
      <div className="two">
        <label>{f.name}<input id="f-name" name="name" required maxLength={120} /></label>
        <label>{f.age}<input id="f-age" name="age" type="number" min={18} max={26} required /></label>
      </div>
      <label>{f.what}<input id="f-what" name="what" required maxLength={300} placeholder={f.whatHint} /></label>
      <div className="two">
        <label>{f.type}
          <select id="f-category" name="category">{([...CATEGORIES, "Other"] as const).map((c) => <option key={c} value={c}>{t.categories[c]}</option>)}</select>
        </label>
        <label>{f.mrr}<input id="f-mrr" name="mrr" type="number" min={0} required /></label>
      </div>
      <label>{f.stack}<input id="f-stack" name="stack" maxLength={300} placeholder="Next.js, Supabase, Paddle" /></label>
      <label>{f.channel}<textarea id="f-channel" name="channel" rows={3} maxLength={2000} /></label>
      <label>{f.contact}<input id="f-contact" name="contact" required maxLength={200} /></label>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn acc lg block" disabled={pending}>{pending ? t.sending : f.submit}</button>
      {st.error && <p className="err" role="alert">{st.error}</p>}
    </form>
  );
}
