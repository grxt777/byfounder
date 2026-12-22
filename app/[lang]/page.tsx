import type { Metadata } from "next";
import BrandIcon from "@/components/BrandIcon";
import Cases from "@/components/Cases";
import Fit from "@/components/Fit";
import { LLink as Link } from "@/components/I18n";
import { Arrow, Chat, Check, Hash, Mic, Video } from "@/components/Icons";
import { LiquidLink } from "@/components/Motion";
import type { Brand } from "@/lib/brands";
import { getDict, pageLang, type LangParams } from "@/lib/dict";
import { alternates } from "@/lib/i18n";
import { COHORT_OPEN } from "@/lib/site";

const STACK: Brand[] = ["claude", "cursor", "openai", "supabase", "vercel", "paddle", "tiktok"];
const FLOW: Brand[] = ["claude", "cursor", "supabase", "vercel"];
const COMMUNITY_ICONS = [Chat, Video, Mic];
// Same curve for the line and the area under it.
const CURVE = "M0,560 C350,550 600,520 760,380 S930,150 975,60";
// Height of each roadmap node, in % of the chart. The line below passes through them.
const ROAD = "M0,92 C5,91 8,88 12.5,86 S30,72 37.5,66 S55,52 62.5,42 S80,18 87.5,12 S97,6 100,4";
const STEPS_Y = [86, 66, 42, 12];

// People in the community preview are made up; the window is labelled as a preview.
const TEAM = ["#2563eb", "#0e7490", "#6d28d9"];
const TIMES = ["18:02", "18:04", "18:11"];
const Face = ({ name, hue }: { name: string; hue: string }) => <span className="face" style={{ background: `linear-gradient(145deg, color-mix(in srgb, ${hue} 60%, #fff), ${hue})` }}>{name[0]}</span>;

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await pageLang(params);
  return { alternates: alternates(lang, "/") };
}

export default async function Home({ params }: LangParams) {
  const { lang, d } = await pageLang(params);
  const t = d.home;
  const u = t.ui;
  const alt = getDict(lang === "ru" ? "en" : "ru").home;
  const people = [t.chat.msgs[0][0], t.chat.msgs[1][0], t.chat.typing];
  const stageUi = [
    <div key="0" className="mini-ui"><span className="ask">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 7 ? "on" : ""} />)}</span><b className="num">7/10</b> {t.stageUi.would}</div>,
    <div key="1" className="mini-ui"><BrandIcon b="vercel" size={14} label={false} /> {t.stageUi.live}<span className="ready"><i className="dot" />{t.stageUi.ready}</span></div>,
    <div key="2" className="mini-ui"><BrandIcon b="paddle" size={14} label={false} /> {t.stageUi.sale}<b className="num plus">+$49</b></div>,
    <div key="3" className="mini-ui">{t.stageUi.growth}<span className="spark">{[18, 26, 34, 48, 66, 100].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</span></div>,
  ];

  return (
    <>
      <section className="x-hero dark" data-glow>
        <div className="wrap x-in">
          <Link href="/pricing" className="live-pill"><span className="dot" aria-hidden="true" /><b>{COHORT_OPEN ? t.cohortOpen : t.cohortSoon}</b><span>{t.cohortFor}</span><Arrow size={14} /></Link>
          <h1>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
          <p className="lead">{t.lead}</p>
          <div className="row">
            <LiquidLink className="lg" href="/pricing"><Fit alt={alt.start}>{t.start}</Fit> <Arrow /></LiquidLink>
            <Link className="btn ghost lg" href="/track-record"><Fit alt={alt.record}>{t.record}</Fit></Link>
          </div>
        </div>
        <div className="curve" role="img" aria-label={t.curve.alt}>
          <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2563eb" stopOpacity="0" /><stop offset=".35" stopColor="#2563eb" /><stop offset="1" stopColor="#00f0ff" /></linearGradient>
              <linearGradient id="ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d6bff" stopOpacity=".42" /><stop offset="1" stopColor="#1d6bff" stopOpacity="0" /></linearGradient>
            </defs>
            <path className="area" d={`${CURVE} L1000,10 L1000,600 L0,600 Z`} fill="url(#ca)" />
            <path className="line blur" d={CURVE} />
            <path className="line" d={CURVE} />
          </svg>
          <svg className="pulse" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d={CURVE} /></svg>
          <div className="mark-p" style={{ left: "52.4%", top: "83.5%", ["--t" as string]: ".7s" }}><i /><span>{t.curve.sale}</span></div>
          <div className="mark-p" style={{ left: "76%", top: "63.3%", ["--t" as string]: "1.1s" }}><i /><span>{t.curve.k1}</span></div>
          <div className="mark-p goal-p" style={{ left: "97.5%", top: "10%", ["--t" as string]: "1.6s" }}><i /><span>{t.curve.goal}<b className="num">$10k<small>{d.story.perMonth}</small></b></span></div>
          <div className="sale-toast" aria-hidden="true"><span><BrandIcon b="paddle" size={18} label={false} /></span><div><small>{t.curve.saleToast}</small><b className="num">+$49.00</b></div></div>
        </div>
        <div className="wrap">
          <div className="stack-strip"><span>{t.stackLabel}</span><ul>{STACK.map((b) => <li key={b}><BrandIcon b={b} size={22} /></li>)}</ul></div>
        </div>
      </section>

      <section className="band" id="track-record">
        <div className="wrap">
          <div className="head" data-reveal>
            <div>
              <div className="eyebrow">{t.recordEyebrow}</div>
              <h2 className="xl">{t.recordH2[0]}<em>{t.recordH2[1]}</em>{t.recordH2[2]}</h2>
              <p className="lead" style={{ margin: "14px 0 0" }}>{t.recordLead}</p>
            </div>
            <Link href="/track-record" className="btn ghost sm">{t.recordAll} <Arrow size={14} /></Link>
          </div>
          <Cases lang={lang} />
        </div>
      </section>

      <section className="band dark road" id="programs">
        <div className="wrap">
          <div className="intro" data-reveal>
            <div className="eyebrow">{t.roadmapEyebrow}</div>
            <h2 className="xl">{t.roadmapH2[0]}<em>{t.roadmapH2[1]}</em>{t.roadmapH2[2]}</h2>
            <p className="lead">{t.roadmapLead}</p>
          </div>
          <div className="pipe" data-reveal>
            <svg className="pipe-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2563eb" /><stop offset="1" stopColor="#00f0ff" /></linearGradient>
                <linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d6bff" stopOpacity=".3" /><stop offset="1" stopColor="#1d6bff" stopOpacity="0" /></linearGradient>
              </defs>
              <path className="area" d={`${ROAD} V100 H0 Z`} fill="url(#pa)" />
              <path className="line" d={ROAD} />
            </svg>
            <svg className="pipe-line pulse" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={ROAD} /></svg>
            <ol>
              {t.stages.map(([amount, title, text, out], i) => (
                <li key={title} style={{ ["--y" as string]: STEPS_Y[i], ["--i" as string]: i }}>
                  <span className="node num"><i />{amount}</span>
                  <div className="stage" data-glow>
                    <small>0{i + 1}</small>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <div aria-hidden="true">{stageUi[i]}</div>
                    <div className="stage-out"><Check size={14} /><span><small>{t.leave}</small> <b>{out}</b></span></div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="band" id="playbooks">
        <div className="wrap">
          <div className="intro" data-reveal>
            <div className="eyebrow">{t.insideEyebrow}</div>
            <h2 className="xl">{t.insideH2[0]}<em>{t.insideH2[1]}</em>{t.insideH2[2]}</h2>
          </div>
          <div className="lab">
            <article className="lab-c wide" data-reveal data-glow>
              <div className="shot" aria-hidden="true">
                <div className="doc">
                  <div className="doc-h"><span>{u.week}</span><b>{u.weekT}</b><small className="num">{u.done}</small></div>
                  <div className="prog"><i /></div>
                  <ul>{u.tasks.map((x, i) => <li key={x} className={i < 3 ? "done" : ""} style={{ ["--i" as string]: i }}><i>{i < 3 && <Check size={12} />}</i>{x}</li>)}</ul>
                </div>
              </div>
              <h3>{t.perks[0][0]}</h3><p>{t.perks[0][1]}</p>
            </article>
            <article className="lab-c wide dark" data-reveal data-glow style={{ ["--d" as string]: 1 }}>
              <div className="shot" aria-hidden="true">
                <div className="prompt"><BrandIcon b="claude" size={16} label={false} /><span>{u.prompt}</span></div>
                <div className="flow">{FLOW.map((b, i) => <div key={b} style={{ ["--i" as string]: i }}><span><BrandIcon b={b} size={26} label={false} /></span><small>{u.flow[i]}</small></div>)}</div>
              </div>
              <h3>{t.perks[1][0]}</h3><p>{t.perks[1][1]}</p>
            </article>
            <article className="lab-c" data-reveal>
              <div className="shot" aria-hidden="true">
                <dl className="pnl num">
                  <div><dt>{u.rev}<em>{u.sample}</em></dt><dd>$10,000</dd></div>
                  <div><dt>{u.ads}</dt><dd>−$900</dd></div>
                  <div><dt>{u.infra}</dt><dd>−$420</dd></div>
                  <div><dt>{u.tools}</dt><dd>−$280</dd></div>
                  <div className="net"><dt>{u.net}<em>84%</em></dt><dd>$8,400</dd></div>
                </dl>
              </div>
              <h3>{t.perks[2][0]}</h3><p>{t.perks[2][1]}</p>
            </article>
            <article className="lab-c" data-reveal style={{ ["--d" as string]: 1 }}>
              <div className="shot" aria-hidden="true">
                <ul className="price-l num">
                  <li><BrandIcon b="claude" label={false} />Claude Pro<b>$20<small>{u.mo}</small></b></li>
                  <li><BrandIcon b="vercel" label={false} />Vercel Pro<b>$20<small>{u.mo}</small></b></li>
                  <li><BrandIcon b="supabase" label={false} />Supabase<b>{u.free}</b></li>
                  <li><BrandIcon b="paddle" label={false} />Paddle<b>5% + 50¢ <small>{u.fee}</small></b></li>
                  <li className="sum">{u.total}<b>$40<small>{u.mo}</small></b></li>
                </ul>
              </div>
              <h3>{t.perks[3][0]}</h3><p>{t.perks[3][1]}</p>
            </article>
            <article className="lab-c" data-reveal data-glow style={{ ["--d" as string]: 2 }}>
              <div className="shot" aria-hidden="true">
                <div className="fun num">
                  {([[u.visits, "10,000", 100, u.sample], [u.trials, "400", 56, "4%"], [u.paid, "40", 26, "10%"]] as const).map(([n, v, w, r]) => (
                    <div key={n}><span>{n}<em>{r}</em></span><i style={{ width: `${w}%` }}><b>{v}</b></i></div>
                  ))}
                </div>
              </div>
              <h3>{t.perks[4][0]}</h3><p>{t.perks[4][1]}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="band soft" id="community">
        <div className="wrap commun">
          <div data-reveal>
            <div className="eyebrow">{t.communityEyebrow}</div>
            <h2 className="xl">{t.communityH2[0]}<em>{t.communityH2[1]}</em>{t.communityH2[2]}</h2>
            <ul>
              {t.community.map(([title, text], i) => {
                const Icon = COMMUNITY_ICONS[i];
                return <li key={title}><span className="ic"><Icon size={18} /></span><div><b>{title}</b><p>{text}</p></div></li>;
              })}
            </ul>
          </div>
          <div className="win dark" aria-hidden="true" data-reveal style={{ ["--d" as string]: 1 }}>
            <div className="win-h">
              <b>{t.chat.title}</b>
              <span className="who">{TEAM.map((h, i) => <Face key={h} name={people[i]} hue={h} />)}<i className="dot" />{t.chat.online}</span>
              <span className="tag">{t.chat.preview}</span>
            </div>
            <div className="win-b">
              <div className="chans">
                {t.chat.channels.map((c, i) => <span key={c} className={i === 1 ? "on" : ""}><Hash size={14} />{c}</span>)}
                <span className="voice"><Video size={14} />{t.chat.voice}<em>{t.chat.live}</em></span>
              </div>
              <div className="msgs">
                {t.chat.msgs.map(([who, text], i) => (
                  <div key={text} className="msg" style={{ ["--i" as string]: i }}>
                    <Face name={who} hue={TEAM[i % 2]} />
                    <div><b>{who}<small className="num">{TIMES[i]}</small></b><p>{text}</p>{i === 1 && <span className="react"><i>🔥 2</i><i>💯 1</i></span>}</div>
                  </div>
                ))}
                <div className="event" style={{ ["--i" as string]: 3 }}>
                  <span className="ic"><Video size={20} /></span>
                  <div><b>{t.chat.event}</b><small>{t.chat.eventWhen}</small><span className="who">{TEAM.map((h, i) => <Face key={h} name={people[i]} hue={h} />)}</span></div>
                  <em><i className="dot" />{t.chat.live}</em>
                </div>
                <div className="typing" style={{ ["--i" as string]: 4 }}><span><i /><i /><i /></span>{t.chat.typing}</div>
                <div className="write">{t.chat.write}<span><Arrow size={14} /></span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="cta dark" data-reveal>
            <h2 className="xl">{t.cta[0]}<em>{t.cta[1]}</em>{t.cta[2]}</h2>
            <p>{t.ctaLead}</p>
            <div className="row"><LiquidLink className="lg" href="/pricing">{t.join} <Arrow /></LiquidLink></div>
          </div>
        </div>
      </section>
    </>
  );
}
