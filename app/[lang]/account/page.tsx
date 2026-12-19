import type { Metadata } from "next";
import { LLink as Link } from "@/components/I18n";
import { pageLang, type LangParams } from "@/lib/dict";
import { locale, withLang } from "@/lib/i18n";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/viewer";
import MembershipPoller from "@/components/MembershipPoller";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return { title: (await pageLang(params)).d.account.title, robots: { index: false } };
}

export default async function Account({ params, searchParams }: LangParams & { searchParams: Promise<{ welcome?: string }> }) {
  const { lang, d } = await pageLang(params);
  const t = d.account;
  const { user, sub, member } = await getViewer();
  if (!user) redirect(`${withLang(lang, "/login")}?next=${withLang(lang, "/account")}`);
  const welcome = (await searchParams).welcome;
  const end = sub?.current_period_end ? new Date(sub.current_period_end).toLocaleDateString(locale(lang), { month: "long", day: "numeric", year: "numeric" }) : null;

  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <div className="eyebrow">{t.title}</div><h1 style={{ fontSize: 40 }}>{t.h1}</h1>
        {welcome && !member && <MembershipPoller />}
        {welcome && member && <p className="ok">{t.welcome}</p>}
        <div className="box" style={{ marginTop: 24 }}>
          <dl className="kv">
            <dt>{d.ui.email}</dt><dd>{user.email}</dd>
            <dt>{t.membership}</dt><dd>{member ? `${d.plans[sub!.plan].label}, ${t.status[sub!.status] ?? sub!.status}` : t.free}</dd>
            {member && end && (<><dt>{t.renews}</dt><dd>{end}</dd></>)}
          </dl>
        </div>
        <div className="row" style={{ marginTop: 20 }}>
          {member ? (
            <>
              {sub?.update_url && <a className="btn ghost" href={sub.update_url}>{t.update}</a>}
              {sub?.cancel_url && <a className="btn ghost" href={sub.cancel_url}>{t.cancel}</a>}
            </>
          ) : (
            <Link className="btn acc" href="/pricing">{t.become}</Link>
          )}
          <form action={`/auth/signout?lang=${lang}`} method="post"><button className="btn ghost">{t.logout}</button></form>
        </div>
      </div>
    </section>
  );
}

// Reads the sign-in cookie to decide what to show, so it renders per request.
export const dynamic = "force-dynamic";
