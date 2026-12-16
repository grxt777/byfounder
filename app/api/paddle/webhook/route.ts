import crypto from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Verifies the Paddle-Signature header: "ts=<unix>;h1=<hex hmac>" where
// h1 = HMAC-SHA256(secret, `${ts}:${rawBody}`). Several h1 values may appear during secret rotation.
function verify(raw: string, header: string, secret: string) {
  const parts = header.split(";").map((p) => p.trim().split("="));
  const ts = parts.find(([k]) => k === "ts")?.[1];
  const sigs = parts.filter(([k]) => k === "h1").map(([, v]) => v);
  if (!ts || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false; // replay window: 5 min
  const expected = Buffer.from(crypto.createHmac("sha256", secret).update(`${ts}:${raw}`).digest("hex"));
  return sigs.some((s) => {
    const got = Buffer.from(s);
    return got.length === expected.length && crypto.timingSafeEqual(got, expected);
  });
}

type SubEvent = {
  event_type: string;
  occurred_at: string;
  data: {
    id: string;
    status: string;
    customer_id: string;
    custom_data?: { user_id?: string } | null;
    items?: { price?: { id?: string } }[];
    current_billing_period?: { ends_at?: string } | null;
    management_urls?: { cancel?: string; update_payment_method?: string } | null;
  };
};

export async function POST(req: Request) {
  const secret = process.env.PADDLE_WEBHOOK_SECRET;
  const db = supabaseAdmin();
  if (!secret || !db) return new Response("Webhook not configured", { status: 500 });

  const raw = await req.text();
  if (!verify(raw, req.headers.get("paddle-signature") || "", secret)) return new Response("Bad signature", { status: 401 });

  const evt = JSON.parse(raw) as SubEvent;
  if (!evt.event_type?.startsWith("subscription.")) return Response.json({ ignored: evt.event_type });

  const d = evt.data;
  const userId = d.custom_data?.user_id;
  if (!userId) return Response.json({ ignored: "no user_id in custom_data" });

  // Paddle can deliver events out of order: keep only the newest state.
  const { data: existing } = await db.from("subscriptions").select("updated_at").eq("id", d.id).maybeSingle();
  if (existing && new Date(existing.updated_at) > new Date(evt.occurred_at)) return Response.json({ skipped: "stale" });

  const priceId = d.items?.[0]?.price?.id ?? null;
  const { error } = await db.from("subscriptions").upsert({
    id: d.id,
    user_id: userId,
    customer_id: d.customer_id,
    status: d.status,
    plan: priceId && priceId === process.env.NEXT_PUBLIC_PADDLE_PRICE_YEARLY ? "year" : "month",
    price_id: priceId,
    current_period_end: d.current_billing_period?.ends_at ?? null,
    cancel_url: d.management_urls?.cancel ?? null,
    update_url: d.management_urls?.update_payment_method ?? null,
    updated_at: evt.occurred_at,
  });
  if (error) return new Response(error.message, { status: 500 }); // Paddle retries on non-2xx
  return Response.json({ ok: true });
}
