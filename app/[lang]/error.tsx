"use client";
import { LLink as Link, useI18n } from "@/components/I18n";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { error: t, home } = useI18n().t;
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap state">
        <div>
          <div className="code num">{t.code}</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,44px)" }}>{t.h1[0]}<em>{t.h1[1]}</em>{t.h1[2]}</h1>
          <p className="lead center">{t.lead}</p>
          <div className="row">
            <button className="btn acc lg" onClick={reset}>{t.retry}</button>
            <Link className="btn ghost lg" href="/">{home}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
