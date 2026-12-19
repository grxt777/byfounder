import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE, langOfPath, stripLang } from "@/lib/i18n";
import { SUPABASE_ANON_KEY, SUPABASE_URL, hasSupabase } from "@/lib/supabase/env";

// 1. Languages: English pages have no prefix in the URL, so "/pricing" is served
//    from app/[lang]/pricing with lang=en. "/ru/..." already matches.
// 2. Keeps the Supabase auth cookie fresh on every request.
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const internal = /^\/(api|auth)(\/|$)/.test(pathname);
  const ogImage = pathname.includes("/opengraph-image");

  // /en/... is the internal name of the English pages: keep one public URL.
  if (/^\/en(\/|$)/.test(pathname) && !ogImage) {
    const url = request.nextUrl.clone();
    // Collapse leading slashes so "/en//evil.com" can't redirect off-site.
    url.pathname = stripLang(pathname).replace(/^[/\\]+/, "/");
    return NextResponse.redirect(url, 308);
  }

  // Someone who picked Russian and types the bare domain gets Russian. Only for
  // real page loads, so in-app navigation is never redirected, and never by
  // guessing from the browser language, so search engines always see English.
  if (pathname === "/" && request.cookies.get(LANG_COOKIE)?.value === "ru" && request.headers.get("sec-fetch-dest") === "document") {
    const url = request.nextUrl.clone();
    url.pathname = "/ru";
    return NextResponse.redirect(url, 307);
  }

  const rewrite = !internal && langOfPath(pathname) === "en" && !/^\/en\//.test(pathname);
  const respond = () => {
    if (!rewrite) return NextResponse.next({ request });
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url, { request });
  };

  let response = respond();
  if (!hasSupabase) return response;
  const sb = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = respond();
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await sb.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/paddle|sitemap.xml|robots.txt|.*\\.(?:png|jpg|svg|ico)$).*)"],
};
