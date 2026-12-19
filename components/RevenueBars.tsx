import { usd } from "@/lib/stories";

export default function RevenueBars({ months, labels, label }: { months: number[]; labels: string[]; label: string }) {
  const max = Math.max(...months, 1);
  return (
    <div className="bars" role="img" aria-label={`${label} ${labels[0]}–${labels[5]}: ${months.map(usd).join(", ")}`}>
      {months.map((v, i) => (
        <div key={i} style={{ height: `${Math.max(2, (v / max) * 100)}%` }} title={usd(v)}>
          <span>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}
