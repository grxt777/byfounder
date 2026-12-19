import type { Metadata } from "next";
import { SubmitForm } from "@/components/Forms";

export const metadata: Metadata = {
  title: "Share your founder story",
  description: "Aged 18–26 and making $3k+ a month? Get featured on ByFounder with a written story, a short video and a blueprint revenue share.",
  alternates: { canonical: "/submit" },
};

const STEPS = [
  ["Send the basics", "Five minutes, the form on this page."],
  ["30-minute call", "We check the numbers with a revenue screenshot."],
  ["We publish", "A free written story and a short video."],
  ["You earn", "A share of blueprint revenue, every month."],
];

export default function Submit() {
  return (
    <section className="band hero-bg">
      <div className="grid-bg" />
      <div className="wrap hero" style={{ alignItems: "start" }}>
        <div>
          <div className="eyebrow">For founders</div>
          <h1>18–26 and making $3k+/mo? <em>Tell us how.</em></h1>
          <p className="lead">We interview you, turn it into a story and a video, and build the blueprint with you. You choose which numbers are public.</p>
          <ol className="timeline">
            {STEPS.map(([t, d], i) => <li key={t}><i>{i + 1}</i><div><b>{t}</b><span>{d}</span></div></li>)}
          </ol>
        </div>
        <SubmitForm />
      </div>
    </section>
  );
}
