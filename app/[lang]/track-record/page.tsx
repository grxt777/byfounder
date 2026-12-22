import type { Metadata } from "next";
import Cases from "@/components/Cases";
import Directory from "@/components/Directory";
import NewsletterForm from "@/components/NewsletterForm";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates } from "@/lib/i18n";
import { getStories } from "@/lib/localize";
import { toCard } from "@/lib/stories";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.record.title, description: d.record.description, alternates: alternates(lang, "/track-record") };
}

export default async function TrackRecord({ params }: LangParams) {
  const { lang, d } = await pageLang(params);
  const t = d.record;
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap">
        <div className="eyebrow">{t.eyebrow}</div>
        <h1>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
        <p className="lead" style={{ marginBottom: 36 }}>{t.lead}</p>
        <Cases lang={lang} />
        <h2 style={{ marginTop: 88 }}>{t.modelsH2}</h2>
        <p className="lead" style={{ marginBottom: 28 }}>{t.modelsLead}</p>
        <Directory stories={getStories(lang).map(toCard)} />
        <div className="card mail">
          <div><h2>{t.mail}</h2><p className="muted">{t.mailNote}</p></div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
