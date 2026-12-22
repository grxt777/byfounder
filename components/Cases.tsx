import BrandIcon from "@/components/BrandIcon";
import { LiquidLink } from "@/components/Motion";
import { Arrow, Up } from "@/components/Icons";
import { CASES } from "@/lib/cases";
import { getDict } from "@/lib/dict";
import type { Lang } from "@/lib/i18n";

export default function Cases({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.cases;
  return (
    <>
      <div className="cases">
        {CASES.map((c, i) => (
          <article key={c.app} className={i === 0 ? "case lead-case dark" : "case"} data-reveal data-glow style={{ ["--d" as string]: i % 3 }}>
            <div className="case-top">
              <span className="app-ic" aria-hidden="true">
                <img src={c.icon} alt="" width={56} height={56} loading="lazy" decoding="async" />
                <i style={{ background: c.hue }}>{c.founder.split(" ").map((w) => w[0]).join("")}</i>
              </span>
              <div><h3>{c.app}</h3><span>{c.founder}, {c.age}</span></div>
              <span className="niche">{c.niche[lang]}</span>
            </div>
            <p className="case-n num">{c.mrr}<small>{c.per[lang]}</small></p>
            <p className="case-w">{c.what[lang]}</p>
            <div className="track"><span className="num">$0</span><i /><b>{c.time[lang]}</b><i /><span className="num">{c.mrr}</span></div>
            <div className="case-b">
              <div><small>{t.channel}</small>{c.channel[lang]}</div>
              <div className="logos">{c.stack.map((b) => <BrandIcon key={b} b={b} />)}</div>
            </div>
            <a className="case-src" href={c.url} target="_blank" rel="noopener nofollow">{t.source}: {c.source}, {c.date[lang]} <Up size={12} /></a>
          </article>
        ))}
        <div className="you dark" data-reveal data-glow>
          <div><b>{t.you}</b><p>{t.youText}</p></div>
          <div className="you-path num" role="img" aria-label="$0 → $10k"><span>$0</span><i /><em>$10k</em></div>
          <LiquidLink href="/pricing" className="lg">{t.youCta} <Arrow /></LiquidLink>
        </div>
      </div>
      <p className="note" style={{ margin: "18px 0 0", maxWidth: 760 }}>{t.note}</p>
    </>
  );
}
