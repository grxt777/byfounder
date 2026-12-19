import { NextResponse } from "next/server";
import { toLang, withLang } from "@/lib/i18n";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const lang = toLang(new URL(request.url).searchParams.get("lang"));
  const sb = await supabaseServer();
  await sb?.auth.signOut();
  return NextResponse.redirect(new URL(withLang(lang, "/"), request.url), { status: 303 });
}
