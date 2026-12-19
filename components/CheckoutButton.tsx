"use client";
import { initializePaddle, type Paddle } from "@paddle/paddle-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { PlanKey } from "@/lib/site";
import { withLang } from "@/lib/i18n";
import { useI18n } from "./I18n";
import NewsletterForm from "./NewsletterForm";

const TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "";
const ENV = process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox";

let paddlePromise: Promise<Paddle | undefined> | null = null;
const getPaddle = () => (paddlePromise ??= initializePaddle({ token: TOKEN, environment: ENV }));

type Props = { plan: PlanKey; priceId: string; email: string | null; userId: string | null; primary?: boolean };

// Paddle's overlay checkout shows card, Apple Pay, Google Pay and PayPal
// automatically, based on the buyer's device and what is enabled in Paddle.
export default function CheckoutButton({ plan, priceId, email, userId, primary }: Props) {
  const { lang, t } = useI18n();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [soon, setSoon] = useState(false);
  const configured = Boolean(TOKEN && priceId);

  useEffect(() => {
    if (configured && userId) getPaddle().then((p) => setReady(!!p));
  }, [configured, userId]);

  const cls = `btn lg block${primary ? " acc" : " ghost"}`;
  const label = plan === "year" ? t.checkout.year : t.checkout.month;

  // Until Paddle is connected, collect the email right here instead of sending
  // a ready-to-buy visitor back to the home page.
  if (!configured)
    return soon ? (
      <div className="waitlist">
        <p className="note" role="status" style={{ margin: 0 }}>{t.checkout.soon}</p>
        <NewsletterForm source="pricing" label={t.checkout.notify} autoFocus />
      </div>
    ) : (
      <button className={cls} onClick={() => setSoon(true)}>{label}</button>
    );
  if (!userId) return <button className={cls} onClick={() => router.push(`${withLang(lang, "/login")}?next=${withLang(lang, "/pricing")}`)}>{label}</button>;

  const open = async () => {
    const paddle = await getPaddle();
    paddle?.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customer: email ? { email } : undefined,
      customData: { user_id: userId },
      settings: { displayMode: "overlay", theme: "light", locale: lang, successUrl: `${window.location.origin}${withLang(lang, "/account")}?welcome=1` },
    });
  };
  return <button className={cls} onClick={open} disabled={!ready}>{label}</button>;
}
