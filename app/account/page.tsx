import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/viewer";
import { PLANS } from "@/lib/site";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default async function Account({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const { user, sub, member } = await getViewer();
  if (!user) redirect("/login?next=/account");
  const welcome = (await searchParams).welcome;
  const end = sub?.current_period_end ? new Date(sub.current_period_end).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : null;

  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <div className="eyebrow">Account</div><h1 style={{ fontSize: 40 }}>Your account</h1>
        {welcome && !member && <p className="ok">Payment received. Your membership turns on as soon as Paddle confirms it, usually within a minute. Refresh this page.</p>}
        {welcome && member && <p className="ok">Welcome in. Every blueprint is unlocked.</p>}
        <div className="box" style={{ marginTop: 24 }}>
          <dl className="kv">
            <dt>Email</dt><dd>{user.email}</dd>
            <dt>Membership</dt><dd>{member ? `${PLANS[sub!.plan].label}, ${sub!.status}` : "Free reader"}</dd>
            {member && end && (<><dt>Renews or ends</dt><dd>{end}</dd></>)}
          </dl>
        </div>
        <div className="row" style={{ marginTop: 20 }}>
          {member ? (
            <>
              {sub?.update_url && <a className="btn ghost" href={sub.update_url}>Update payment method</a>}
              {sub?.cancel_url && <a className="btn ghost" href={sub.cancel_url}>Cancel membership</a>}
            </>
          ) : (
            <Link className="btn acc" href="/pricing">Become a member</Link>
          )}
          <form action="/auth/signout" method="post"><button className="btn ghost">Log out</button></form>
        </div>
      </div>
    </section>
  );
}

// Reads the sign-in cookie to decide what to show, so it renders per request.
export const dynamic = "force-dynamic";
