"use client";
import { useState } from "react";
import { fill } from "@/lib/i18n";
import { useI18n } from "./I18n";
import { usd } from "@/lib/stories";

export default function RevenueModel() {
  const t = useI18n().t.model;
  const [v, setV] = useState({ members: 200, yearly: 0, sponsors: 3, deal: 1500, affiliate: 300 });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: Number(e.target.value) || 0 });
  const y = v.yearly / 100;
  const parts = [
    [t.parts[0], v.members * (1 - y) * 29, "var(--ink)"],
    [t.parts[1], (v.members * y * 149) / 12, "#8a8a8a"],
    [t.parts[2], v.sponsors * v.deal, "var(--acc)"],
    [t.parts[3], v.affiliate, "#0b7f8f"],
  ] as const;
  const total = parts.reduce((a, p) => a + p[1], 0);

  return (
    <div className="calc" style={{ marginTop: 24 }}>
      <div className="form">
        <label>{fill(t.members, { n: v.members })}<input id="m-members" type="range" min={0} max={600} step={10} value={v.members} onChange={set("members")} /></label>
        <label>{fill(t.yearly, { n: v.yearly })}<input id="m-yearly" type="range" min={0} max={100} step={5} value={v.yearly} onChange={set("yearly")} /></label>
        <label>{fill(t.sponsors, { n: v.sponsors })}<input id="m-sponsors" type="range" min={0} max={6} value={v.sponsors} onChange={set("sponsors")} /></label>
        <label>{t.deal}<input id="m-deal" type="number" min={0} step={100} value={v.deal} onChange={set("deal")} /></label>
        <label>{t.affiliate}<input id="m-aff" type="number" min={0} step={50} value={v.affiliate} onChange={set("affiliate")} /></label>
      </div>
      <div>
        <div className="muted">{t.total}</div>
        <div className="total">{usd(total)}</div>
        <div className="sbar">
          {parts.filter((p) => p[1] > 0).map(([n, val, c]) => (
            <div key={n} style={{ width: `${(val / total) * 100}%`, background: c }}>{val / total > 0.12 ? usd(val) : ""}</div>
          ))}
        </div>
        <div className="legend">{parts.map(([n, , c]) => <span key={n} style={{ ["--c" as string]: c }}>{n}</span>)}</div>
        <div className="goal"><i style={{ width: `${Math.min(100, total / 100)}%` }} /></div>
        <p className="sm" style={{ marginTop: 8 }}>{total >= 10000 ? fill(t.reached, { x: usd(total - 10000) }) : fill(t.short, { x: usd(10000 - total) })}</p>
        <p className="note">{t.note}</p>
      </div>
    </div>
  );
}
