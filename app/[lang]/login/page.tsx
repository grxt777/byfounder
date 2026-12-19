import type { Metadata } from "next";
import Logo from "@/components/Logo";
import LoginForm from "@/components/LoginForm";
import { LLink as Link } from "@/components/I18n";
import { pageLang, type LangParams } from "@/lib/dict";
import { withLang } from "@/lib/i18n";
import { safeNext } from "@/lib/safe-next";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return { title: (await pageLang(params)).d.login.title, robots: { index: false } };
}

export default async function Login({ params, searchParams }: LangParams & { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { lang, d } = await pageLang(params);
  const t = d.login;
  const sp = await searchParams;
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap">
        <div className="auth">
          <div className="center" style={{ marginBottom: 28 }}>
            <div style={{ marginBottom: 12 }}><Logo size={64} /></div>
            <h1 style={{ fontSize: 34 }}>{t.h1}</h1>
            <p className="muted" style={{ margin: 0 }}>{t.lead}</p>
          </div>
          <div className="form-card">
            {sp.error && <p className="err" role="alert">{t.expired}</p>}
            <LoginForm next={safeNext(sp.next, withLang(lang, "/account"))} />
          </div>
          <p className="note center" style={{ marginTop: 18 }}>{t.agree[0]}<Link href="/terms">{t.agree[1]}</Link>{t.agree[2]}<Link href="/privacy">{t.agree[3]}</Link>.</p>
        </div>
      </div>
    </section>
  );
}
