import type { Metadata } from "next";
import { LLink as Link } from "@/components/I18n";
import { pageLang } from "@/lib/dict";
import { alternates, fill, locale, plural, withLang } from "@/lib/i18n";
import { ageText, getStories, getStory } from "@/lib/localize";
import { notFound } from "next/navigation";
import RevenueBars from "@/components/RevenueBars";
import { Arrow, Lock, Up } from "@/components/Icons";
import { short, toCard, usd } from "@/lib/stories";
import Avatar from "@/components/Avatar";
import { SITE } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  const t = d.story;
  const s = getStory((await params).slug, lang);
  if (!s) return {};
  const title = fill(t.metaTitle, { title: s.title, mrr: short(s.mrr), age: ageText(lang, s.age) });
  const description = fill(t.metaDescription, { name: s.name, age: ageText(lang, s.age), mrr: usd(s.mrr), start: usd(s.startCost), stack: s.stack.join(", "), channel: s.channel });
  return {
    title,
    description,
    alternates: alternates(lang, `/stories/${s.slug}`),
    openGraph: { type: "article", title, description, url: withLang(lang, `/stories/${s.slug}`), publishedTime: s.published },
    twitter: { title, description },
  };
}

export default async function StoryPage({ params }: Props) {
  const { lang, d } = await pageLang(params);
  const t = d.story;
  const s = getStory((await params).slug, lang);
  if (!s) notFound();
  const { member } = await getViewer();
  const first = s.name.split(" ")[0];
  const count = (forms: readonly [string, string, string], n: number) => fill(plural(lang, n, forms), { n });
  const cmax = Math.max(...s.costs.map((c) => c[1]));
  const csum = s.costs.reduce((a, c) => a + c[1], 0);
  const growth = Math.round((s.months[5] / s.months[4] - 1) * 100);
  const more = getStories(lang).filter((x) => x.slug !== s.slug).slice(0, 3).map(toCard);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: s.title,
    description: s.hook,
    datePublished: s.published,
    inLanguage: locale(lang),
    mainEntityOfPage: `${SITE.url}${withLang(lang, `/stories/${s.slug}`)}`,
    publisher: { "@id": `${SITE.url}/#org` },
    isAccessibleForFree: false,
    hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".gate" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="band hero-bg" style={{ paddingTop: "clamp(28px,4vw,48px)" }}>
        <div className="wrap story">
          <article>
            <nav className="crumbs" aria-label={t.crumbs}><Link href="/track-record">{d.ui.nav.record}</Link><span>/</span><span>{d.ui.categories[s.category]}</span></nav>
            <div className="who" style={{ marginBottom: 20 }}>
              <Avatar s={s} />
              <div><b>{s.name}, {s.age}</b><div className="note">{s.city} · {fill(t.published, { date: new Date(s.published).toLocaleDateString(locale(lang), { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) })}</div></div>
            </div>
            <h1 style={{ fontSize: "clamp(34px,4.6vw,56px)" }}>{s.title}{t.at}<em>{short(s.mrr)}{t.perMo}</em></h1>
            <p className="lead">{s.hook}</p>

            {s.video && (
              <figure className="clip">
                <video src={s.video} poster={s.photo} autoPlay muted loop playsInline preload="metadata" aria-label={fill(t.video, { name: s.name, title: s.title })} />
              </figure>
            )}
            <div className="card feat" style={{ margin: "32px 0 12px" }}>
              <div className="feat-top">
                <div className="big num">{usd(s.mrr)}<small>{t.perMonth}</small></div>
                <span className="up"><Up />{fill(t.mom, { n: growth })}</span>
              </div>
              <RevenueBars months={s.months} labels={d.months} label={d.barsLabel} />
            </div>
            <div className="statrow">
              <div><small>{t.started}</small><b className="num">{usd(s.startCost)}</b></div>
              <div><small>{t.first1k}</small><b>{fill(t.month, { n: s.monthsTo1k })}</b></div>
              <div><small>{t.team}</small><b>{s.team}</b></div>
              <div><small>{t.firstSales}</small><b>{s.channel}</b></div>
            </div>

            <h2 className="sec">{t.story}</h2>
            {s.story.map((p, i) => <p key={i}>{p}</p>)}

            <h2 className="sec">{t.costs}<span className="num">{usd(csum)}</span></h2>
            <div className="cost">
              {s.costs.map(([n, v]) => (
                <div key={n}><span>{n}</span><em style={{ width: `${(v / cmax) * 100}%` }} /><b className="num">{usd(v)}</b></div>
              ))}
            </div>
            <p className="note" style={{ marginTop: 12 }}>{fill(t.margin, { n: Math.round((1 - csum / s.mrr) * 100) })}</p>

            <section className="card gate glow" id="blueprint">
              <span className="lock"><Lock size={20} /></span>
              <div className="eyebrow" style={{ marginBottom: 8 }}>{t.blueprint}</div>
              <h2 style={{ fontSize: "clamp(24px,3vw,34px)" }}>{fill(t.copy, { name: first })}</h2>
              {member ? (
                <>
                  <ol className="steps">{s.blueprint.steps.map((x) => <li key={x}>{x}</li>)}</ol>
                  <h3>{t.funnel}</h3>
                  <div className="funnel">{s.blueprint.funnel.map((x, i) => <div key={x} style={{ width: `${100 - i * 14}%` }}>{x}</div>)}</div>
                  <h3 style={{ marginTop: 24 }}>{t.templates}</h3>
                  <div className="tiles">{s.blueprint.templates.map((x) => <div key={x} className="tile"><b>{x}</b></div>)}</div>
                  <h3 style={{ marginTop: 24 }}>{t.ask}</h3>
                  <p className="muted">{fill(t.ama, { slug: s.slug })}</p>
                </>
              ) : (
                <>
                  <p className="muted">{fill(t.locked, { steps: count(t.steps, s.blueprint.steps.length), templates: count(t.templatesN, s.blueprint.templates.length), name: first })}</p>
                  {/* Locked content is never sent to non-members: only placeholders render. */}
                  <ol className="steps locked" aria-hidden="true">
                    {s.blueprint.steps.slice(0, 4).map((x, i) => <li key={i}><span>{"█".repeat(Math.min(36, x.length))}</span></li>)}
                  </ol>
                  <div className="row">
                    <Link className="btn acc lg" href="/pricing">{t.unlock} <Arrow /></Link>
                    <Link className="btn ghost lg" href={`/login?next=${withLang(lang, `/stories/${s.slug}`)}`}>{t.member}</Link>
                  </div>
                </>
              )}
            </section>
          </article>

          <aside className="sticky">
            <div className="box">
              <dl className="kv">
                <dt>{t.founder}</dt><dd>{s.name}, {s.age}</dd>
                <dt>{t.location}</dt><dd>{s.city}</dd>
                <dt>{t.revenue}</dt><dd className="num">{usd(s.mrr)}{t.perMo}</dd>
                <dt>{t.started}</dt><dd className="num">{usd(s.startCost)}</dd>
                <dt>{t.type}</dt><dd>{d.ui.categories[s.category]}</dd>
              </dl>
            </div>
            <div className="box">
              <b>{t.stack}</b>
              <div className="tags">{s.stack.map((x) => <span key={x} className="tag">{x}</span>)}</div>
              <p className="note" style={{ margin: "12px 0 0" }}>{t.affiliate}</p>
            </div>
            {!member && (
              <div className="box mini">
                <b>{t.getFull}</b>
                <p className="note" style={{ margin: 0 }}>{t.getFullNote}</p>
                <Link className="btn ghost block" href="/pricing">{t.plans} <Arrow size={16} /></Link>
              </div>
            )}
            <p className="note">{t.sample}</p>
          </aside>
        </div>
      </section>

      <section className="band soft">
        <div className="wrap">
          <div className="head"><h2>{t.more}</h2><Link href="/track-record" className="btn ghost sm">{t.all} <Arrow size={14} /></Link></div>
          <div className="list">
            {more.map((m) => (
              <Link key={m.slug} href={`/stories/${m.slug}`} className="item">
                <Avatar s={m} />
                <div><h3>{m.title}</h3><p>{m.name}, {m.age} · {m.city}</p></div>
                <div className="mrr"><b className="num">{short(m.mrr)}</b><small>{d.ui.dir.perMonth}</small></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// Reads the sign-in cookie to decide what to show, so it renders per request.
export const dynamic = "force-dynamic";
