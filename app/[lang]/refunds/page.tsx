import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates, fill } from "@/lib/i18n";
import { SUPPORT_EMAIL } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return { title: d.legal.refunds.title, alternates: alternates(lang, "/refunds") };
}

export default async function Refunds({ params }: LangParams) {
  const { d } = await pageLang(params);
  const t = d.legal.refunds;
  return (
    <Legal d={d.legal} title={t.title}>
      {t.text.map((x) => <p key={x}>{fill(x, { email: SUPPORT_EMAIL })}</p>)}
    </Legal>
  );
}
