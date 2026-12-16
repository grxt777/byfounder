import { supabaseServer } from "./supabase/server";

export type Subscription = {
  id: string;
  status: string;
  plan: "month" | "year";
  current_period_end: string | null;
  cancel_url: string | null;
  update_url: string | null;
};

const ACTIVE = ["active", "trialing", "past_due"];

export async function getViewer() {
  const sb = await supabaseServer();
  if (!sb) return { user: null, sub: null as Subscription | null, member: false };
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { user: null, sub: null, member: false };
  const { data } = await sb
    .from("subscriptions")
    .select("id,status,plan,current_period_end,cancel_url,update_url")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const sub = (data as Subscription | null) ?? null;
  return { user, sub, member: !!sub && ACTIVE.includes(sub.status) };
}
