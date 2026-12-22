import { ImageResponse } from "next/og";
import { pageLang, type LangParams } from "@/lib/dict";
import { LANGS } from "@/lib/i18n";
import { LOGO_SRC } from "@/components/Logo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ByFounder: real numbers from young founders";

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function OG({ params }: LangParams) {
  const t = (await pageLang(params)).d.og;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #070a12 45%, #10317f)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 700 }}>
          <img src={LOGO_SRC} width={76} height={76} alt="" />
          ByFounder
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{t.title}</div>
        <div style={{ fontSize: 28, color: "#9fb0cc" }}>{t.sub}</div>
      </div>
    ),
    size,
  );
}
