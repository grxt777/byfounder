import type { Dict } from "@/lib/dict";

// Starter legal text so Paddle's website review finds the pages it asks for.
// Have it checked by a lawyer and fill in your legal entity before launch.
export default function Legal({ d, title, children }: { d: Dict["legal"]; title: string; children: React.ReactNode }) {
  return (
    <section className="band">
      <div className="wrap prose">
        <div className="eyebrow">{d.eyebrow}</div><h1 style={{ fontSize: "clamp(32px,4vw,44px)" }}>{title}</h1>
        <p className="note">{d.updated}</p>
        {d.translation && <p className="note">{d.translation}</p>}
        {children}
      </div>
    </section>
  );
}
