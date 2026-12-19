export default function Loading() {
  return (
    <section className="band" aria-busy="true" aria-label="Loading">
      <div className="wrap" style={{ display: "grid", gap: 16 }}>
        <div className="skel" style={{ height: 18, width: 120 }} />
        <div className="skel" style={{ height: 56, width: "min(640px, 90%)" }} />
        <div className="skel" style={{ height: 20, width: "min(480px, 70%)" }} />
        <div className="skel" style={{ height: 260, marginTop: 16 }} />
      </div>
    </section>
  );
}
