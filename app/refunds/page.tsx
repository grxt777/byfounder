import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Refund policy", alternates: { canonical: "/refunds" } };

export default function Refunds() {
  return (
    <Legal title="Refund policy">
      <p>If ByFounder membership is not for you, request a full refund within 14 days of your first payment or of a yearly renewal.</p>
      <p>Refunds are processed by Paddle.com, our merchant of record. Contact Paddle through the link in your receipt email, or write to {SUPPORT_EMAIL} and we will arrange it.</p>
      <p>After 14 days you can cancel at any time and keep access until the end of the paid period; that period is not refunded.</p>
    </Legal>
  );
}
