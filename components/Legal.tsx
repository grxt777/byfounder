// Starter legal text so Paddle's website review finds the pages it asks for.
// Have it checked by a lawyer and fill in your legal entity before launch.
export default function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="band">
      <div className="wrap prose">
        <div className="eyebrow">Legal</div><h1 style={{ fontSize: "clamp(32px,4vw,44px)" }}>{title}</h1>
        <p className="note">Last updated December 16, 2026</p>
        {children}
      </div>
    </section>
  );
}
