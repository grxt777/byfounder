"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// After checkout, Paddle confirms the payment to our webhook a few seconds
// later. Re-check the account every 3 seconds for up to 90 seconds, so the
// member never has to refresh by hand. The page re-renders as a member once
// the webhook has run, which unmounts this component.
export default function MembershipPoller() {
  const router = useRouter();
  const [tries, setTries] = useState(0);
  const giveUp = tries >= 30;
  useEffect(() => {
    if (giveUp) return;
    const t = setTimeout(() => { router.refresh(); setTries((n) => n + 1); }, 3000);
    return () => clearTimeout(t);
  }, [tries, giveUp, router]);
  return giveUp ? (
    <p className="ok" role="status">Payment received. Paddle is taking longer than usual to confirm it. Refresh this page in a minute, or write to support if it still shows Free reader.</p>
  ) : (
    <p className="ok" role="status"><span className="spin" aria-hidden="true" />Payment received. Turning on your membership, this usually takes under a minute.</p>
  );
}
