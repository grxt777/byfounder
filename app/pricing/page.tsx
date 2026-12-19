import type { Metadata } from "next";
import Link from "next/link";
import CheckoutButton from "@/components/CheckoutButton";
import { Check } from "@/components/Icons";
import { PLANS } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

export const metadata: Metadata = {
  title: "Blueprints membership: $29/mo or $149/yr",
  description: "Unlock every founder blueprint: step-by-step launch plans, templates, funnel numbers and a members Discord. Pay with card, Apple Pay, Google Pay or PayPal.",
  alternates: { canonical: "/pricing" },
};

const FEATURES = {
  month: ["Every blueprint, a new one weekly", "Copy-paste templates and funnels", "Members Discord with founders", "Cancel anytime in one click"],
  year: ["Everything in monthly", "Monthly live founder AMA calls", "Early access to new stories", "Two blueprints you vote on each quarter"],
};

const FAQ = [
  ["What is the difference between a story and a blueprint?", "Stories are free and tell what happened: the numbers, the stack, the first customers. Blueprints are for members and give the exact steps, templates and funnel numbers to repeat it."],
  ["Can I cancel anytime?", "Yes. Cancel from your account page in one click. You keep access until the end of the period you paid for."],
  ["Which payment methods do you accept?", "Card, Apple Pay, Google Pay and PayPal, depending on your device and country. Payments are processed by Paddle, our merchant of record."],
  ["Do you offer refunds?", "Yes, within 14 days of your first payment if the membership is not for you. See the refund policy for details."],
  ["Are the numbers real?", "Founders show a revenue screenshot on a call before we publish. They choose which numbers are public."],
];

export default async function Pricing() {
  const { user, member } = await getViewer();
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band hero-bg">
        <div className="grid-bg" />
        <div className="wrap">
          <div className="center" style={{ maxWidth: 720 }}>
            <div className="eyebrow">Pricing</div>
            <h1>Copy the path, <em>not just the story</em></h1>
            <p className="lead center">Stories stay free. Members get every blueprint, all templates and the Discord with the founders.</p>
          </div>
          {member && <p className="ok center" style={{ maxWidth: 880, marginTop: 24 }}>You&rsquo;re already a member. <Link href="/account">Manage membership</Link></p>}
          <div className="plans">
            {(["month", "year"] as const).map((k) => {
              const p = PLANS[k];
              const best = k === "year";
              return (
                <div key={k} className={`plan${best ? " best glow" : ""}`}>
                  <div className="plan-h"><b>{p.label}</b>{best && <span className="tag spark">Save 57%</span>}</div>
                  <div>
                    <div className="price num">${p.price}<small>/{p.per}</small></div>
                    <p className="note" style={{ margin: "8px 0 0" }}>{best ? "$12.42 a month, billed yearly" : "Billed monthly"}</p>
                  </div>
                  {!member && <CheckoutButton plan={k} priceId={p.priceId} email={user?.email ?? null} userId={user?.id ?? null} primary={best} />}
                  <ul className="checks">{FEATURES[k].map((f) => <li key={f}><Check size={16} />{f}</li>)}</ul>
                </div>
              );
            })}
          </div>
          <div className="pay">
            {["Card", "Apple Pay", "Google Pay", "PayPal"].map((x) => <span key={x}>{x}</span>)}
          </div>
          <p className="note center" style={{ marginTop: 12, maxWidth: 560 }}>
            Payments are processed by Paddle.com, our merchant of record, which handles sales tax and VAT. Prices in USD. <Link href="/refunds">Refund policy</Link>.
          </p>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <h2 className="center" style={{ marginBottom: 32 }}>Questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}

// Reads the sign-in cookie to decide what to show, so it renders per request.
export const dynamic = "force-dynamic";
