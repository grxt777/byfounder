import { BRANDS, type Brand } from "@/lib/brands";

export default function BrandIcon({ b, size = 18, label = true }: { b: Brand; size?: number; label?: boolean }) {
  const x: { name: string; d: string; color?: string } = BRANDS[b];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={x.color ?? "currentColor"} role={label ? "img" : undefined} aria-label={label ? x.name : undefined} aria-hidden={label ? undefined : true}>
      {label && <title>{x.name}</title>}
      <path d={x.d} />
    </svg>
  );
}
