"use client";
import { useMemo, useState } from "react";
import { CATEGORIES, short, type Category, type StoryCard } from "@/lib/stories";
import { fill } from "@/lib/i18n";
import Avatar from "./Avatar";
import { LLink as Link, useI18n } from "./I18n";
import { Search } from "./Icons";

type Sort = "mrr" | "start" | "age" | "new";
const REVENUE = [[5000, "$5k+"], [10000, "$10k+"], [25000, "$25k+"]] as const;

export default function Directory({ stories }: { stories: StoryCard[] }) {
  const { t: { dir, categories } } = useI18n();
  const [cats, setCats] = useState<Category[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("mrr");
  const [min, setMin] = useState(0);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return stories
      .filter((s) => (!cats.length || cats.includes(s.category)) && s.mrr >= min)
      .filter((s) => !t || [s.title, s.name, s.channel, s.category, categories[s.category], ...s.stack].join(" ").toLowerCase().includes(t))
      .sort((a, b) =>
        sort === "mrr" ? b.mrr - a.mrr : sort === "start" ? a.startCost - b.startCost : sort === "age" ? a.age - b.age : b.published.localeCompare(a.published),
      );
  }, [stories, cats, q, sort, min, categories]);

  const toggle = (c: Category) => setCats((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));
  const reset = () => { setCats([]); setQ(""); setMin(0); };
  const filtered = cats.length > 0 || q !== "" || min > 0;

  return (
    <div>
      <div className="toolbar">
        <div className="search">
          <Search size={18} />
          <input type="search" id="dir-q" placeholder={dir.search} value={q} onChange={(e) => setQ(e.target.value)} aria-label={dir.searchLabel} />
        </div>
        <select id="dir-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={dir.sortLabel}>
          <option value="mrr">{dir.mrr}</option>
          <option value="new">{dir.new}</option>
          <option value="start">{dir.start}</option>
          <option value="age">{dir.age}</option>
        </select>
      </div>
      <div className="chips" role="group" aria-label={dir.filters}>
        <button type="button" className="chip" aria-pressed={!cats.length} onClick={() => setCats([])}>{dir.all}</button>
        {CATEGORIES.map((c) => (
          <button type="button" key={c} className="chip" aria-pressed={cats.includes(c)} onClick={() => toggle(c)}>{categories[c]}</button>
        ))}
        <span className="sep" aria-hidden />
        {REVENUE.map(([v, l]) => (
          <button type="button" key={v} className="chip acc" aria-pressed={min === v} onClick={() => setMin(min === v ? 0 : v)}>{l}{dir.perMo}</button>
        ))}
      </div>
      <p className="note" style={{ margin: "0 0 12px" }}>
        {fill(dir.count, { n: list.length, total: stories.length })}
        {filtered && <> · <button type="button" onClick={reset} style={{ all: "unset", cursor: "pointer", textDecoration: "underline" }}>{dir.clear}</button></>}
      </p>
      <div className="list">
        {list.map((s) => (
          <Link key={s.slug} href={`/stories/${s.slug}`} className="item">
            <Avatar s={s} />
            <div>
              <h3>{s.title}</h3>
              <p>{s.name}, {s.age} · {s.city}</p>
              <div className="tags">
                <span className="tag hot">{categories[s.category]}</span>
                <span className="tag">{fill(dir.started, { n: s.startCost })}</span>
                <span className="tag">{fill(dir.to1k, { n: s.monthsTo1k })}</span>
              </div>
            </div>
            <div className="mrr"><b className="num">{short(s.mrr)}</b><small>{dir.perMonth}</small></div>
          </Link>
        ))}
        {!list.length && <div className="empty">{dir.empty}</div>}
      </div>
    </div>
  );
}
