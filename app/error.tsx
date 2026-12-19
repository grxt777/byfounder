"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap state">
        <div>
          <div className="code num">Oops</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,44px)" }}>Something <em>broke on our side</em></h1>
          <p className="lead center">Try again. If it keeps happening, the stories are still one click away.</p>
          <div className="row">
            <button className="btn acc lg" onClick={reset}>Try again</button>
            <Link className="btn ghost lg" href="/">Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
