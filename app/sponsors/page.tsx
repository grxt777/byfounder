import type { Metadata } from "next";
import { SponsorForm } from "@/components/Forms";
import { PACKAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sponsor ByFounder: reach young builders in the US",
  description: "Put your AI API, hosting or payments product in front of founders aged 18–26 who ship. Newsletter, story video and monthly packages.",
  alternates: { canonical: "/sponsors" },
};

export default function Sponsors() {
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap hero" style={{ alignItems: "start" }}>
        <div>
          <div className="eyebrow">For sponsors</div>
          <h1>Reach young builders <em>who ship</em></h1>
          <p className="lead">Our readers are 18–26, mostly in the US, and they buy tools: AI APIs, hosting, payments, no-code. Sponsors appear inside stories, not next to them.</p>
          <div className="pkgs">
            {PACKAGES.map(([n, p, d]) => (
              <div key={n} className="pkg">
                <div><h3>{n}</h3><p>{d}</p></div>
                <span className="num">{p}</span>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 14 }}>Audience numbers are shared on request once tracked.</p>
        </div>
        <SponsorForm />
      </div>
    </section>
  );
}
