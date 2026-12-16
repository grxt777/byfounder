import { initials } from "@/lib/stories";

type Founder = { name: string; color: string; photo?: string };

// Shows the founder's photo when the story has one, otherwise their initials.
// Put photos in public/founders/ and set `photo` in lib/stories.ts.
export default function Avatar({ s, className = "av" }: { s: Founder; className?: string }) {
  return (
    <span className={className} style={{ background: s.color }}>
      {s.photo ? <img src={s.photo} alt={s.name} loading="lazy" decoding="async" /> : initials(s.name)}
    </span>
  );
}
