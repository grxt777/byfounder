import type { Metadata } from "next";
import { LLink as Link } from "@/components/I18n";
import Directory from "@/components/Directory";
import RevenueBars from "@/components/RevenueBars";
import NewsletterForm from "@/components/NewsletterForm";
import Avatar from "@/components/Avatar";
import CountUp from "@/components/CountUp";
import { Arrow, Chat, File, Funnel, Map, Stack, Up } from "@/components/Icons";
import { pageLang, type LangParams } from "@/lib/dict";
import { alternates, fill } from "@/lib/i18n";
import { ageText, getStories } from "@/lib/localize";
import { short, toCard, usd } from "@/lib/stories";

const PERK_ICONS = [Map, File, Funnel, Stack, Chat];

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await pageLang(params);
  return { alternates: alternates(lang, "/") };
}

export default async function Home({ params }: LangParams) {
  const { lang, d } = await pageLang(params);
  const t = d.home;
  const STORIES = getStories(lang);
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
            <Link href={`/stories/${f.slug}`} className="pill"><b><span className="dot" aria-hidden="true" />{t.new}</b>{fill(t.pill, { name: f.name, mrr: short(f.mrr), age: ageText(lang, f.age) })} <Arrow size={14} /></Link>
            <h1>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
            <p className="lead">{t.lead}</p>
            <NewsletterForm />
            <div className="proof">
              <div className="faces">
                {STORIES.slice(0, 4).map((s) => <Avatar key={s.slug} s={s} className="" />)}
              </div>
              {t.proof}
            </div>
          </div>

          <Link className="card feat glow" href={`/stories/${f.slug}`}>
            <div className="feat-top">
              <div className="who">
                <Avatar s={f} />
                <div>
                  <b>{f.name}, {f.age}</b>
                  <div className="sm muted">{f.city}</div>
                </div>
              </div>
              <span className="up"><Up />{fill(d.story.mom, { n: growth })}</span>
            </div>
            <div>
              <div className="sm muted" style={{ marginBottom: 6 }}>{f.title}</div>
              <div className="big num"><CountUp value={f.mrr} kind="usd" /><small>{d.story.perMonth}</small></div>
            </div>
            <RevenueBars months={f.months} labels={d.months} label={d.barsLabel} />
            <div className="facts">
              <div><small>{d.story.started}</small><b className="num">{usd(f.startCost)}</b></div>
              <div><small>{d.story.first1k}</small><b>{fill(d.story.month, { n: f.monthsTo1k })}</b></div>
              <div><small>{d.story.firstSales}</small><b>{f.channel}</b></div>
            </div>
          </Link>
        </div>

        <div className="wrap" style={{ marginTop: "clamp(48px,7vw,88px)" }}>
          <div className="stats">
            <div data-reveal><b className="num"><CountUp value={STORIES.length} /></b><span>{t.stats[0]}</span></div>
            <div data-reveal style={{ ["--d" as string]: 1 }}><b className="num"><CountUp value={total} kind="short" /></b><span>{t.stats[1]}</span></div>
            <div data-reveal style={{ ["--d" as string]: 2 }}><b className="num"><CountUp value={avgAge} /></b><span>{t.stats[2]}</span></div>
            <div data-reveal style={{ ["--d" as string]: 3 }}><b className="num acc"><CountUp value={avgStart} kind="usd" /></b><span>{t.stats[3]}</span></div>
          </div>
        </div>
      </section>

      <section className="band" id="stories" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <div className="eyebrow">{t.directory}</div>
              <h2>{t.stories}</h2>
            </div>
            <Link href="/submit" className="btn ghost sm">{t.share} <Arrow size={14} /></Link>
          </div>
          <Directory stories={STORIES.map(toCard)} />
        </div>
      </section>

      <section className="band soft">
        <div className="wrap">
          <div className="center" style={{ maxWidth: 640, marginBottom: 40 }} data-reveal>
            <div className="eyebrow">{t.membership}</div>
            <h2>{t.h2[0]}<em>{t.h2[1]}</em>{t.h2[2]}</h2>
            <p className="lead center">{t.lead2}</p>
          </div>
          <div className="tiles bento">
            {t.perks.map(([title, text], i) => {
              const Icon = PERK_ICONS[i];
              return <div key={title} className="tile" data-reveal style={{ ["--d" as string]: i }}><span className="ic"><Icon size={18} /></span><b>{title}</b><p>{text}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="cta" data-reveal>
            <h2>{t.cta[0]}<em>{t.cta[1]}</em>{t.cta[2]}</h2>
            <p>{t.ctaLead}</p>
            <div className="row">
              <Link className="btn acc lg" href="/pricing">{d.ui.nav.cta} <Arrow /></Link>
              <Link className="btn lg inv" href="/#stories">{t.read}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
