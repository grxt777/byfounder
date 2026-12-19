import { Fragment } from "react";
import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates, fill } from "@/lib/i18n";
import { LEGAL_ENTITY, SUPPORT_EMAIL } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.legal.terms.title, alternates: alternates(lang, "/terms") };
}

export default async function Terms({ params }: LangParams) {
  const { d } = await pageLang(params);
  const t = d.legal.terms;
  return (
    <Legal d={d.legal} title={t.title}>
      <p>{fill(t.intro, { entity: LEGAL_ENTITY })}</p>
      {t.sections.map(([h, ...text]) => (
        <Fragment key={h}>
          <h2>{h}</h2>
          {text.map((x) => <p key={x}>{fill(x, { email: SUPPORT_EMAIL })}</p>)}
        </Fragment>
      ))}
    </Legal>
  );
}
