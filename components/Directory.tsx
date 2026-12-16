"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, initials, short, type Category, type StoryCard } from "@/lib/stories";
import { Search } from "./Icons";

type Sort = "mrr" | "start" | "age" | "new";
const REVENUE = [[5000, "$5k+"], [10000, "$10k+"], [25000, "$25k+"]] as const;

export default function Directory({ stories }: { stories: StoryCard[] }) {
  const [cats, setCats] = useState<Category[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("mrr");
  const [min, setMin] = useState(0);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return stories
      .filter((s) => (!cats.length || cats.includes(s.category)) && s.mrr >= min)
      .filter((s) => !t || [s.title, s.name, s.channel, s.category, ...s.stack].join(" ").toLowerCase().includes(t))
      .sort((a, b) =>
        sort === "mrr" ? b.mrr - a.mrr : sort === "start" ? a.startCost - b.startCost : sort === "age" ? a.age - b.age : b.published.localeCompare(a.published),
      );
  }, [stories, cats, q, sort, min]);

  const toggle = (c: Category) => setCats((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));
  const reset = () => { setCats([]); setQ(""); setMin(0); };
  const filtered = cats.length > 0 || q !== "" || min > 0;

  return (
    <div>
      <div className="toolbar">
        <div className="search">
          <Search size={18} />
          <input type="search" id="dir-q" placeholder="Search by idea, stack or channel" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search stories" />
        </div>
        <select id="dir-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort stories">
          <option value="mrr">Highest revenue</option>
          <option value="new">Newest</option>
          <option value="start">Cheapest to start</option>
          <option value="age">Youngest founder</option>
        </select>
      </div>
      <div className="chips" role="group" aria-label="Filters">
        <button type="button" className="chip" aria-pressed={!cats.length} onClick={() => setCats([])}>All</button>
        {CATEGORIES.map((c) => (
          <button type="button" key={c} className="chip" aria-pressed={cats.includes(c)} onClick={() => toggle(c)}>{c}</button>
        ))}
        <span className="sep" aria-hidden />
        {REVENUE.map(([v, l]) => (
          <button type="button" key={v} className="chip acc" aria-pressed={min === v} onClick={() => setMin(min === v ? 0 : v)}>{l}/mo</button>
        ))}
      </div>
      <p className="note" style={{ margin: "0 0 12px" }}>
        {list.length} of {stories.length} stories · sample data
        {filtered && <> · <button type="button" onClick={reset} style={{ all: "unset", cursor: "pointer", textDecoration: "underline" }}>Clear filters</button></>}
      </p>
      <div className="list">
        {list.map((s) => (
          <Link key={s.slug} href={`/stories/${s.slug}`} className="item">
            <span className="av" style={{ background: s.color }}>{initials(s.name)}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.name}, {s.age} · {s.city}</p>
              <div className="tags">
                <span className="tag hot">{s.category}</span>
                <span className="tag">Started with ${s.startCost}</span>
                <span className="tag">$1k/mo in {s.monthsTo1k} mo</span>
              </div>
            </div>
            <div className="mrr"><b className="num">{short(s.mrr)}</b><small>per month</small></div>
          </Link>
        ))}
        {!list.length && <div className="empty">No stories match these filters.</div>}
      </div>
    </div>
  );
}
