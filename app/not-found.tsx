import Link from "next/link";
import { Arrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap state">
        <div>
          <div className="code num">404</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,44px)" }}>This page <em>doesn&rsquo;t exist</em></h1>
          <p className="lead center">The link may be old, or the story moved. The founders are still here.</p>
          <div className="row">
            <Link className="btn acc lg" href="/#stories">Browse stories <Arrow /></Link>
            <Link className="btn ghost lg" href="/">Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
