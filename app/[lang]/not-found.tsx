"use client";
import { LLink as Link, useI18n } from "@/components/I18n";
import { Arrow } from "@/components/Icons";

export default function NotFound() {
  const { notFound: t, home } = useI18n().t;
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap state">
        <div>
          <div className="code num">404</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,44px)" }}>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
          <p className="lead center">{t.lead}</p>
          <div className="row">
            <Link className="btn acc lg" href="/track-record">{t.browse} <Arrow /></Link>
            <Link className="btn ghost lg" href="/">{home}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
