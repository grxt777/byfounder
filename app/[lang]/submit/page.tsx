import type { Metadata } from "next";
import { SubmitForm } from "@/components/Forms";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.submit.title, description: d.submit.description, alternates: alternates(lang, "/submit") };
}

export default async function Submit({ params }: LangParams) {
  const { d } = await pageLang(params);
  const t = d.submit;
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap hero" style={{ alignItems: "start" }}>
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h1>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
          <p className="lead">{t.lead}</p>
          <ol className="timeline">
            {t.steps.map(([title, text], i) => <li key={title}><i>{i + 1}</i><div><b>{title}</b><span>{text}</span></div></li>)}
          </ol>
        </div>
        <SubmitForm />
      </div>
    </section>
  );
}
