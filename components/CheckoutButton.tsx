"use client";
import { initializePaddle, type Paddle } from "@paddle/paddle-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { PlanKey } from "@/lib/site";

const TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "";
const ENV = process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox";

let paddlePromise: Promise<Paddle | undefined> | null = null;
const getPaddle = () => (paddlePromise ??= initializePaddle({ token: TOKEN, environment: ENV }));

type Props = { plan: PlanKey; priceId: string; email: string | null; userId: string | null; primary?: boolean };

// Paddle's overlay checkout shows card, Apple Pay, Google Pay and PayPal
// automatically, based on the buyer's device and what is enabled in Paddle.
export default function CheckoutButton({ plan, priceId, email, userId, primary }: Props) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [soon, setSoon] = useState(false);
  const configured = Boolean(TOKEN && priceId);

  useEffect(() => {
    if (configured && userId) getPaddle().then((p) => setReady(!!p));
  }, [configured, userId]);

  const cls = `btn lg block${primary ? " acc" : " ghost"}`;
  const label = plan === "year" ? "Get yearly" : "Get monthly";

  if (!configured)
    return (
      <div style={{ display: "grid", gap: 8 }}>
        <button className={cls} onClick={() => setSoon(true)}>{label}</button>
        {soon && <p className="note" role="status" style={{ margin: 0 }}>Checkout opens soon. Leave your email on the home page and we&rsquo;ll tell you first.</p>}
      </div>
    );
  if (!userId) return <button className={cls} onClick={() => router.push("/login?next=/pricing")}>{label}</button>;

  const open = async () => {
    const paddle = await getPaddle();
    paddle?.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customer: email ? { email } : undefined,
      customData: { user_id: userId },
      settings: { displayMode: "overlay", theme: "light", locale: "en", successUrl: `${window.location.origin}/account?welcome=1` },
    });
  };
  return <button className={cls} onClick={open} disabled={!ready}>{label}</button>;
}
