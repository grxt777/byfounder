"use client";
import { useRouter } from "next/navigation";
import { useI18n } from "./I18n";
import { useEffect, useState } from "react";

// After checkout, Paddle confirms the payment to our webhook a few seconds
// later. Re-check the account every 3 seconds for up to 90 seconds, so the
// member never has to refresh by hand. The page re-renders as a member once
// the webhook has run, which unmounts this component.
export default function MembershipPoller() {
  const { poller } = useI18n().t;
  const router = useRouter();
  const [tries, setTries] = useState(0);
  const giveUp = tries >= 30;
  useEffect(() => {
    if (giveUp) return;
    const t = setTimeout(() => { router.refresh(); setTries((n) => n + 1); }, 3000);
    return () => clearTimeout(t);
  }, [tries, giveUp, router]);
  return giveUp ? (
    <p className="ok" role="status">{poller.slow}</p>
  ) : (
    <p className="ok" role="status"><span className="spin" aria-hidden="true" />{poller.wait}</p>
  );
}
