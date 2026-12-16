import { MONTHS, usd } from "@/lib/stories";

export default function RevenueBars({ months }: { months: number[] }) {
  const max = Math.max(...months, 1);
  return (
    <div className="bars" role="img" aria-label={`Monthly revenue ${MONTHS[0]}–${MONTHS[5]}: ${months.map(usd).join(", ")}`}>
      {months.map((v, i) => (
        <div key={i} style={{ height: `${Math.max(2, (v / max) * 100)}%` }} title={usd(v)}>
          <span>{MONTHS[i]}</span>
        </div>
      ))}
    </div>
  );
}
