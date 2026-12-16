import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { LEGAL_ENTITY, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal title="Privacy policy">
      <p>{LEGAL_ENTITY} collects only what it needs to run ByFounder.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Account: your email and, if you sign in with Google or Apple, the basic profile they share.</li>
        <li>Membership: status and renewal date received from Paddle. We never see or store card numbers.</li>
        <li>Forms: what you send in the newsletter, story submission and sponsor forms.</li>
      </ul>
      <h2>Who processes it</h2>
      <p>Supabase (database and sign-in), Paddle (payments, as merchant of record) and our hosting provider.</p>
      <h2>Your choices</h2>
      <p>Unsubscribe from any email with one click. To delete your account or data, email {SUPPORT_EMAIL}.</p>
    </Legal>
  );
}
