import type { Metadata } from "next";
import { SponsorForm } from "@/components/Forms";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates } from "@/lib/i18n";
import { PACKAGES } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.sponsors.title, description: d.sponsors.description, alternates: alternates(lang, "/sponsors") };
}

export default async function Sponsors({ params }: LangParams) {
  const { d } = await pageLang(params);
  const t = d.sponsors;
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap hero" style={{ alignItems: "start" }}>
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h1>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
          <p className="lead">{t.lead}</p>
          <div className="pkgs">
            {PACKAGES.map(([n, p], i) => (
              <div key={n} className="pkg">
                <div><h3>{d.ui.packages[i][0]}</h3><p>{d.ui.packages[i][1]}</p></div>
                <span className="num">{p}</span>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 14 }}>{t.note}</p>
        </div>
        <SponsorForm />
      </div>
    </section>
  );
}
