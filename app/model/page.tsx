import type { Metadata } from "next";
import RevenueModel from "@/components/RevenueModel";

export const metadata: Metadata = { title: "Revenue model", robots: { index: false } };

export default function Model() {
  return (
    <section className="band">
      <div className="wrap">
        <h1>Path to $10k a month in 90 days</h1>
        <p className="lead">Internal planning tool. Move the sliders to see how members, the yearly share, sponsors and affiliate income add up.</p>
        <RevenueModel />
      </div>
    </section>
  );
}
