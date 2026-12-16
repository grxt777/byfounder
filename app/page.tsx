import Link from "next/link";
import Directory from "@/components/Directory";
import RevenueBars from "@/components/RevenueBars";
import NewsletterForm from "@/components/NewsletterForm";
import { Arrow, Chat, File, Funnel, Map, Stack, Up } from "@/components/Icons";
import { STORIES, initials, short, toCard, usd } from "@/lib/stories";

const PERKS = [
  [Map, "Step-by-step launch plan", "What they did in week 1, month 1 and month 3."],
  [File, "Copy-paste templates", "The cold emails, landing copy and DMs that worked."],
  [Funnel, "Funnel with real conversion", "Visitors, trials and paid, with the actual rates."],
  [Stack, "Tool stack with costs", "Every tool they pay for and what it costs per month."],
  [Chat, "Founder AMA in Discord", "Ask the founder what the story left out."],
] as const;

export default function Home() {
  const f = [...STORIES].sort((a, b) => b.mrr - a.mrr)[0];
  const total = STORIES.reduce((a, s) => a + s.mrr, 0);
  const avgAge = Math.round(STORIES.reduce((a, s) => a + s.age, 0) / STORIES.length);
  const avgStart = STORIES.reduce((a, s) => a + s.startCost, 0) / STORIES.length;
  const growth = Math.round((f.months[5] / f.months[4] - 1) * 100);

  return (
    <>
      <section className="band hero-bg">
        <div className="grid-bg" />
        <div className="wrap hero">
          <div>
            <Link href={`/stories/${f.slug}`} className="pill"><b>New</b>{f.name} hit {short(f.mrr)}/mo at {f.age} <Arrow size={14} /></Link>
            <h1>How 18–26 year-olds build <em>$3k–$50k/mo</em> internet businesses</h1>
            <p className="lead">
              Real numbers from young founders: age, stack, what it cost to start and where the first customers came from.
              Members get the blueprint to copy it.
            </p>
            <NewsletterForm />
            <div className="proof">
              <div className="faces">
                {STORIES.slice(0, 4).map((s) => <span key={s.slug} style={{ background: s.color }}>{initials(s.name)}</span>)}
              </div>
              One free story a week. No spam.
            </div>
          </div>

          <Link className="card feat glow" href={`/stories/${f.slug}`}>
            <div className="feat-top">
              <div className="who">
                <span className="av" style={{ background: f.color }}>{initials(f.name)}</span>
                <div>
                  <b>{f.name}, {f.age}</b>
                  <div className="sm muted">{f.city}</div>
                </div>
              </div>
              <span className="up"><Up />{growth}% MoM</span>
            </div>
            <div>
              <div className="sm muted" style={{ marginBottom: 6 }}>{f.title}</div>
              <div className="big num">{usd(f.mrr)}<small>/month</small></div>
            </div>
            <RevenueBars months={f.months} />
            <div className="facts">
              <div><small>Started with</small><b className="num">{usd(f.startCost)}</b></div>
              <div><small>First $1k/mo</small><b>Month {f.monthsTo1k}</b></div>
              <div><small>First sales</small><b>{f.channel}</b></div>
            </div>
          </Link>
        </div>

        <div className="wrap" style={{ marginTop: "clamp(48px,7vw,88px)" }}>
          <div className="stats">
            <div><b className="num">{STORIES.length}</b><span>founder stories</span></div>
            <div><b className="num">{short(total)}</b><span>combined monthly revenue</span></div>
            <div><b className="num">{avgAge}</b><span>average founder age</span></div>
            <div><b className="num acc">{usd(avgStart)}</b><span>average cost to start</span></div>
          </div>
        </div>
      </section>

      <section className="band" id="stories" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow">Directory</div>
              <h2>Founder stories</h2>
            </div>
            <Link href="/submit" className="btn ghost sm">Share yours <Arrow size={14} /></Link>
          </div>
          <Directory stories={STORIES.map(toCard)} />
        </div>
      </section>

      <section className="band soft">
        <div className="wrap">
          <div className="center" style={{ maxWidth: 640, marginBottom: 40 }}>
            <div className="eyebrow">Membership</div>
            <h2>Free story. <em>Paid blueprint.</em></h2>
            <p className="lead center">The story tells you what happened. The blueprint gives you the exact steps to do it yourself.</p>
          </div>
          <div className="tiles">
            {PERKS.map(([Icon, t, d]) => (
              <div key={t} className="tile"><span className="ic"><Icon size={18} /></span><b>{t}</b><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="cta">
            <h2>Stop guessing. <em>Copy what works.</em></h2>
            <p>Every blueprint, every template and the founders on Discord. From $12.42 a month, cancel anytime.</p>
            <div className="row">
              <Link className="btn acc lg" href="/pricing">Get blueprints <Arrow /></Link>
              <Link className="btn lg inv" href="#stories">Read free stories</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
