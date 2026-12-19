import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RevenueBars from "@/components/RevenueBars";
import { Arrow, Lock, Up } from "@/components/Icons";
import { STORIES, getStory, short, toCard, usd } from "@/lib/stories";
import Avatar from "@/components/Avatar";
import { SITE } from "@/lib/site";
import { getViewer } from "@/lib/viewer";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getStory((await params).slug);
  if (!s) return {};
  const title = `${s.title}: ${short(s.mrr)}/mo at ${s.age}`;
  const description = `${s.name} (${s.age}) makes ${usd(s.mrr)} a month. Started with ${usd(s.startCost)}. Stack: ${s.stack.join(", ")}. First customers: ${s.channel}.`;
  return {
    title,
    description,
    alternates: { canonical: `/stories/${s.slug}` },
    openGraph: { type: "article", title, description, url: `/stories/${s.slug}`, publishedTime: s.published },
    twitter: { title, description },
  };
}

export default async function StoryPage({ params }: Props) {
  const s = getStory((await params).slug);
  if (!s) notFound();
  const { member } = await getViewer();
  const cmax = Math.max(...s.costs.map((c) => c[1]));
  const csum = s.costs.reduce((a, c) => a + c[1], 0);
  const growth = Math.round((s.months[5] / s.months[4] - 1) * 100);
  const more = STORIES.filter((x) => x.slug !== s.slug).slice(0, 3).map(toCard);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: s.title,
    description: s.hook,
    datePublished: s.published,
    inLanguage: "en-US",
    mainEntityOfPage: `${SITE.url}/stories/${s.slug}`,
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
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/#stories">Stories</Link><span>/</span><span>{s.category}</span></nav>
            <div className="who" style={{ marginBottom: 20 }}>
              <Avatar s={s} />
              <div><b>{s.name}, {s.age}</b><div className="note">{s.city} · Published {new Date(s.published).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div></div>
            </div>
            <h1 style={{ fontSize: "clamp(34px,4.6vw,56px)" }}>{s.title} at <em>{short(s.mrr)}/mo</em></h1>
            <p className="lead">{s.hook}</p>

            {s.video && (
              <figure className="clip">
                <video src={s.video} poster={s.photo} autoPlay muted loop playsInline preload="metadata" aria-label={`${s.name} talks about ${s.title.toLowerCase()}`} />
              </figure>
            )}
            <div className="card feat" style={{ margin: "32px 0 12px" }}>
              <div className="feat-top">
                <div className="big num">{usd(s.mrr)}<small>/month</small></div>
                <span className="up"><Up />{growth}% MoM</span>
              </div>
              <RevenueBars months={s.months} />
            </div>
            <div className="statrow">
              <div><small>Started with</small><b className="num">{usd(s.startCost)}</b></div>
              <div><small>First $1k/mo</small><b>Month {s.monthsTo1k}</b></div>
              <div><small>Team</small><b>{s.team}</b></div>
              <div><small>First sales</small><b>{s.channel}</b></div>
            </div>

            <h2 className="sec">The story</h2>
            {s.story.map((p, i) => <p key={i}>{p}</p>)}

            <h2 className="sec">Monthly costs: <span className="num">{usd(csum)}</span></h2>
            <div className="cost">
              {s.costs.map(([n, v]) => (
                <div key={n}><span>{n}</span><em style={{ width: `${(v / cmax) * 100}%` }} /><b className="num">{usd(v)}</b></div>
              ))}
            </div>
            <p className="note" style={{ marginTop: 12 }}>Margin about {Math.round((1 - csum / s.mrr) * 100)}% before taxes.</p>

            <section className="card gate glow" id="blueprint">
              <span className="lock"><Lock size={20} /></span>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Blueprint</div>
              <h2 style={{ fontSize: "clamp(24px,3vw,34px)" }}>Copy {s.name.split(" ")[0]}&rsquo;s path, step by step</h2>
              {member ? (
                <>
                  <ol className="steps">{s.blueprint.steps.map((x) => <li key={x}>{x}</li>)}</ol>
                  <h3>Funnel</h3>
                  <div className="funnel">{s.blueprint.funnel.map((x, i) => <div key={x} style={{ width: `${100 - i * 14}%` }}>{x}</div>)}</div>
                  <h3 style={{ marginTop: 24 }}>Templates</h3>
                  <div className="tiles">{s.blueprint.templates.map((x) => <div key={x} className="tile"><b>{x}</b></div>)}</div>
                  <h3 style={{ marginTop: 24 }}>Ask the founder</h3>
                  <p className="muted">AMA thread in the members Discord, channel #{s.slug}.</p>
                </>
              ) : (
                <>
                  <p className="muted">{s.blueprint.steps.length} steps, real funnel numbers, {s.blueprint.templates.length} templates and a Discord AMA with {s.name.split(" ")[0]}.</p>
                  {/* Locked content is never sent to non-members: only placeholders render. */}
                  <ol className="steps locked" aria-hidden="true">
                    {s.blueprint.steps.slice(0, 4).map((x, i) => <li key={i}><span>{"█".repeat(Math.min(36, x.length))}</span></li>)}
                  </ol>
                  <div className="row">
                    <Link className="btn acc lg" href="/pricing">Unlock from $12.42/mo <Arrow /></Link>
                    <Link className="btn ghost lg" href={`/login?next=/stories/${s.slug}`}>I&rsquo;m a member</Link>
                  </div>
                </>
              )}
            </section>
          </article>

          <aside className="sticky">
            <div className="box">
              <dl className="kv">
                <dt>Founder</dt><dd>{s.name}, {s.age}</dd>
                <dt>Location</dt><dd>{s.city}</dd>
                <dt>Revenue</dt><dd className="num">{usd(s.mrr)}/mo</dd>
                <dt>Started with</dt><dd className="num">{usd(s.startCost)}</dd>
                <dt>Type</dt><dd>{s.category}</dd>
              </dl>
            </div>
            <div className="box">
              <b>Stack</b>
              <div className="tags">{s.stack.map((x) => <span key={x} className="tag">{x}</span>)}</div>
              <p className="note" style={{ margin: "12px 0 0" }}>Some tool links may be affiliate links.</p>
            </div>
            {!member && (
              <div className="box mini">
                <b>Get the full blueprint</b>
                <p className="note" style={{ margin: 0 }}>Steps, templates and funnel for this and every other story.</p>
                <Link className="btn ghost block" href="/pricing">See plans <Arrow size={16} /></Link>
              </div>
            )}
            <p className="note">Sample story for development.</p>
          </aside>
        </div>
      </section>

      <section className="band soft">
        <div className="wrap">
          <div className="head"><h2>More stories</h2><Link href="/#stories" className="btn ghost sm">All stories <Arrow size={14} /></Link></div>
          <div className="list">
            {more.map((m) => (
              <Link key={m.slug} href={`/stories/${m.slug}`} className="item">
                <Avatar s={m} />
                <div><h3>{m.title}</h3><p>{m.name}, {m.age} · {m.city}</p></div>
                <div className="mrr"><b className="num">{short(m.mrr)}</b><small>per month</small></div>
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
