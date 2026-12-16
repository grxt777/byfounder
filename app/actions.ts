"use server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { supabaseServer } from "@/lib/supabase/server";

export type FormState = { ok?: string; error?: string };

const s = (f: FormData, k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max);
const isEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// Public forms write only from the server with the service-role key, after the
// honeypot and validation below. The anon key has no insert rights on these
// tables (see supabase/schema.sql), so nobody can skip these checks.
async function insert(table: string, row: Record<string, unknown>): Promise<string | null> {
  const sb = supabaseAdmin();
  if (!sb) return "Supabase is not configured yet.";
  const { error } = await sb.from(table).insert(row);
  if (error?.code === "23505") return null; // duplicate (e.g. already subscribed)
  return error ? "Could not save. Please try again." : null;
}

const SOURCES = ["home", "pricing"] as const;

export async function subscribeNewsletter(_: FormState, f: FormData): Promise<FormState> {
  if (s(f, "website")) return { ok: "Thanks!" }; // honeypot
  const email = s(f, "email", 200).toLowerCase();
  if (!isEmail(email)) return { error: "Enter a valid email." };
  const raw = s(f, "source", 20);
  const source = (SOURCES as readonly string[]).includes(raw) ? raw : "home";
  const err = await insert("newsletter", { email, source });
  if (err) return { error: err };
  return { ok: source === "pricing" ? "You're on the list. We'll email you the moment checkout opens." : "You're in. One story every week." };
}

export async function submitStory(_: FormState, f: FormData): Promise<FormState> {
  if (s(f, "website")) return { ok: "Thanks!" };
  const name = s(f, "name", 120), what = s(f, "what"), contact = s(f, "contact", 200);
  const age = Number(f.get("age")), mrr = Number(f.get("mrr"));
  if (!name || !what || !contact) return { error: "Name, what you built and contact are required." };
  if (!(age >= 18 && age <= 26)) return { error: "ByFounder features founders aged 18–26." };
  if (!(mrr >= 0)) return { error: "Enter monthly revenue in USD." };
  // user_id comes from the verified session, never from the form.
  const sb = await supabaseServer();
  const user = sb ? (await sb.auth.getUser()).data.user : null;
  const err = await insert("story_submissions", {
    name, age, what, mrr: Math.round(mrr), contact,
    category: s(f, "category", 40), stack: s(f, "stack"), channel: s(f, "channel", 2000), user_id: user?.id ?? null,
  });
  return err ? { error: err } : { ok: `Thanks, ${name}. We'll reach out within a week to set up a call.` };
}

export async function requestSponsor(_: FormState, f: FormData): Promise<FormState> {
  if (s(f, "hp")) return { ok: "Thanks!" };
  const company = s(f, "company", 120), email = s(f, "email", 200);
  if (!company || !isEmail(email)) return { error: "Company and a valid work email are required." };
  const err = await insert("sponsor_requests", {
    company, email, website: s(f, "site"), package: s(f, "package", 80), message: s(f, "message", 2000),
  });
  return err ? { error: err } : { ok: `Thanks, ${company}. We'll reply within 2 business days.` };
}
