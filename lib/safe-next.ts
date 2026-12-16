// Only allow redirects back to this site. Anything that would resolve to
// another origin ("//evil.com", "/\evil.com", "/\t/evil.com", "https://...")
// falls back to the default page.
const BASE = "https://byfounder.invalid";

export function safeNext(next: string | null | undefined, fallback = "/account"): string {
  if (!next || !next.startsWith("/")) return fallback;
  try {
    const url = new URL(next, BASE);
    if (url.origin !== BASE) return fallback;
    return url.pathname + url.search + url.hash;
  } catch {
    return fallback;
  }
}
