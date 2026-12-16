"use client";
import { useState } from "react";
import { usd } from "@/lib/stories";

export default function RevenueModel() {
  const [v, setV] = useState({ members: 200, yearly: 0, sponsors: 3, deal: 1500, affiliate: 300 });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: Number(e.target.value) || 0 });
  const y = v.yearly / 100;
  const parts = [
    ["Monthly members", v.members * (1 - y) * 29, "var(--ink)"],
    ["Yearly members", (v.members * y * 149) / 12, "#8a8a8a"],
    ["Sponsors", v.sponsors * v.deal, "var(--acc)"],
    ["Affiliate", v.affiliate, "#1d9bf0"],
  ] as const;
  const total = parts.reduce((a, p) => a + p[1], 0);

  return (
    <div className="calc" style={{ marginTop: 24 }}>
      <div className="form">
        <label>Paying members: {v.members}<input id="m-members" type="range" min={0} max={600} step={10} value={v.members} onChange={set("members")} /></label>
        <label>Share on yearly plan: {v.yearly}%<input id="m-yearly" type="range" min={0} max={100} step={5} value={v.yearly} onChange={set("yearly")} /></label>
        <label>Sponsors per month: {v.sponsors}<input id="m-sponsors" type="range" min={0} max={6} value={v.sponsors} onChange={set("sponsors")} /></label>
        <label>Average sponsor deal (USD)<input id="m-deal" type="number" min={0} step={100} value={v.deal} onChange={set("deal")} /></label>
        <label>Affiliate income per month (USD)<input id="m-aff" type="number" min={0} step={50} value={v.affiliate} onChange={set("affiliate")} /></label>
      </div>
      <div>
        <div className="muted">Monthly revenue</div>
        <div className="total">{usd(total)}</div>
        <div className="sbar">
          {parts.filter((p) => p[1] > 0).map(([n, val, c]) => (
            <div key={n} style={{ width: `${(val / total) * 100}%`, background: c }}>{val / total > 0.12 ? usd(val) : ""}</div>
          ))}
        </div>
        <div className="legend">{parts.map(([n, , c]) => <span key={n} style={{ ["--c" as string]: c }}>{n}</span>)}</div>
        <div className="goal"><i style={{ width: `${Math.min(100, total / 100)}%` }} /></div>
        <p className="sm" style={{ marginTop: 8 }}>{total >= 10000 ? `Goal reached: ${usd(total - 10000)} above $10,000.` : `${usd(10000 - total)} short of $10,000.`}</p>
        <p className="note">Yearly plans count as $149 ÷ 12 = $12.42 a month. At 200 members, every 10% that pick yearly lowers monthly revenue by about $330.</p>
      </div>
    </div>
  );
}
