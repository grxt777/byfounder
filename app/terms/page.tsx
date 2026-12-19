import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { LEGAL_ENTITY, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal title="Terms of service">
      <p>These terms govern your use of byfounder.app, operated by {LEGAL_ENTITY}. By using the site you agree to them.</p>
      <h2>Service</h2>
      <p>ByFounder publishes free founder stories and paid blueprints (guides, templates and access to a members community). Stories describe what individual founders did; results vary and nothing on the site is financial, legal or investment advice.</p>
      <h2>Membership and billing</h2>
      <p>Memberships are sold as monthly ($29) or yearly ($149) subscriptions in USD and renew automatically until cancelled. Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders, and handles customer service inquiries and returns for payments.</p>
      <p>You can cancel any time from your account page; access continues until the end of the paid period.</p>
      <h2>Acceptable use</h2>
      <p>Membership is for one person. Do not resell, republish or share blueprint content or templates outside the membership.</p>
      <h2>Submitted content</h2>
      <p>If you submit your story, you confirm the numbers are accurate and give us permission to publish the parts you approve.</p>
      <h2>Contact</h2>
      <p>{SUPPORT_EMAIL}</p>
    </Legal>
  );
}
