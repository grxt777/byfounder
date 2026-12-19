import type { Metadata } from "next";
import Logo from "@/components/Logo";
import LoginForm from "@/components/LoginForm";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap">
        <div className="auth">
          <div className="center" style={{ marginBottom: 28 }}>
            <div style={{ marginBottom: 12 }}><Logo size={64} /></div>
            <h1 style={{ fontSize: 34 }}>Welcome to ByFounder</h1>
            <p className="muted" style={{ margin: 0 }}>Log in or create an account. No password needed.</p>
          </div>
          <div className="form-card">
            {sp.error && <p className="err" role="alert">Sign-in link expired or failed. Try again.</p>}
            <LoginForm next={safeNext(sp.next)} />
          </div>
          <p className="note center" style={{ marginTop: 18 }}>By continuing you agree to the <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.</p>
        </div>
      </div>
    </section>
  );
}
