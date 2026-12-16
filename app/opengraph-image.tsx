import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ByFounder: real numbers from young founders";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fff", color: "#141414", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 700 }}>
          <div style={{ width: 56, height: 56, background: "#f26625", color: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>B</div>
          ByFounder
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>How 18–26 year-olds build $3k–$50k/mo internet businesses</div>
        <div style={{ fontSize: 28, color: "#666" }}>Real numbers. Step-by-step blueprints.</div>
      </div>
    ),
    size,
  );
}
