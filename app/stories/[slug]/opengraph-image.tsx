import { ImageResponse } from "next/og";
import { STORIES, getStory, usd } from "@/lib/stories";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Founder story on ByFounder";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const s = getStory((await params).slug);
  const max = Math.max(...(s?.months ?? [1]));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 64, background: "#fff", color: "#141414", fontFamily: "sans-serif", gap: 48 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, fontWeight: 700 }}>
            <div style={{ width: 44, height: 44, background: "#f26625", color: "#fff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>B</div>
            ByFounder
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>{s?.title ?? "Founder story"}</div>
          <div style={{ fontSize: 28, color: "#666" }}>{s ? `${s.name}, ${s.age} · started with ${usd(s.startCost)}` : ""}</div>
        </div>
        <div style={{ width: 420, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 16 }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>{s ? usd(s.mrr) : ""}</div>
          <div style={{ fontSize: 24, color: "#666" }}>per month</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 240 }}>
            {(s?.months ?? []).map((v, i, a) => (
              <div key={i} style={{ flex: 1, height: `${Math.max(3, (v / max) * 100)}%`, background: i === a.length - 1 ? "#f26625" : "#e7e7e7", borderRadius: 6 }} />
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
