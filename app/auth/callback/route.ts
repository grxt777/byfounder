import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { langOfPath, withLang } from "@/lib/i18n";
import { safeNext } from "@/lib/safe-next";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"));
  const sb = await supabaseServer();
  if (code && sb) {
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
  }
  return NextResponse.redirect(new URL(`${withLang(langOfPath(next), "/login")}?error=1`, url.origin));
}
