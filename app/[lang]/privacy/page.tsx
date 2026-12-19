import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates, fill } from "@/lib/i18n";
import { LEGAL_ENTITY, SUPPORT_EMAIL } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.legal.privacy.title, alternates: alternates(lang, "/privacy") };
}

export default async function Privacy({ params }: LangParams) {
  const { d } = await pageLang(params);
  const t = d.legal.privacy;
  return (
    <Legal d={d.legal} title={t.title}>
      <p>{fill(t.intro, { entity: LEGAL_ENTITY })}</p>
      <h2>{t.collect}</h2>
      <ul>{t.items.map((x) => <li key={x}>{x}</li>)}</ul>
      <h2>{t.who}</h2>
      <p>{t.whoText}</p>
      <h2>{t.choices}</h2>
      <p>{fill(t.choicesText, { email: SUPPORT_EMAIL })}</p>
    </Legal>
  );
}
