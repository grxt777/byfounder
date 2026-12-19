import type { Metadata } from "next";
import { LLink as Link } from "@/components/I18n";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates } from "@/lib/i18n";
import CheckoutButton from "@/components/CheckoutButton";
import { Check } from "@/components/Icons";
import { PLANS } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.pricing.title, description: d.pricing.description, alternates: alternates(lang, "/pricing") };
}

export default async function Pricing({ params }: LangParams) {
  const { d } = await pageLang(params);
  const t = d.pricing;
  const { user, member } = await getViewer();
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band hero-bg">
        <div className="grid-bg" />
        <div className="wrap">
          <div className="center" style={{ maxWidth: 720 }}>
            <div className="eyebrow">{t.eyebrow}</div>
            <h1>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
            <p className="lead center">{t.lead}</p>
          </div>
          {member && <p className="ok center" style={{ maxWidth: 880, marginTop: 24 }}>{t.already} <Link href="/account">{t.manage}</Link></p>}
          <div className="plans">
            {(["month", "year"] as const).map((k) => {
              const p = PLANS[k];
              const best = k === "year";
              return (
                <div key={k} className={`plan${best ? " best glow" : ""}`}>
                  <div className="plan-h"><b>{d.plans[k].label}</b>{best && <span className="tag spark">{t.save}</span>}</div>
                  <div>
                    <div className="price num">${p.price}<small>/{d.plans[k].per}</small></div>
                    <p className="note" style={{ margin: "8px 0 0" }}>{best ? t.yearNote : t.monthNote}</p>
                  </div>
                  {!member && <CheckoutButton plan={k} priceId={p.priceId} email={user?.email ?? null} userId={user?.id ?? null} primary={best} />}
                  <ul className="checks">{t.features[k].map((f) => <li key={f}><Check size={16} />{f}</li>)}</ul>
                </div>
              );
            })}
          </div>
          <div className="pay">
            {[t.card, "Apple Pay", "Google Pay", "PayPal"].map((x) => <span key={x}>{x}</span>)}
          </div>
          <p className="note center" style={{ marginTop: 12, maxWidth: 560 }}>
            {t.paddle} <Link href="/refunds">{t.refund}</Link>.
          </p>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <h2 className="center" style={{ marginBottom: 32 }}>{t.questions}</h2>
          <div className="faq">
            {t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}

// Reads the sign-in cookie to decide what to show, so it renders per request.
export const dynamic = "force-dynamic";
