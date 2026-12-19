// Only allow redirects back to this site. Anything that would resolve to
// another origin ("//evil.com", "/\evil.com", "/\t/evil.com", "https://...")
// falls back to the default page.
const BASE = "https://byfounder.invalid";

export function safeNext(next: string | null | undefined, fallback = "/account"): string {
  if (!next || !next.startsWith("/")) return fallback;
  try {
    const url = new URL(next, BASE);
    if (url.origin !== BASE) return fallback;
    // Dot segments can collapse into a leading "//" ("/.//evil.com" -> "//evil.com"),
    // so check where the normalized path would lead as well.
    const path = url.pathname + url.search + url.hash;
    return new URL(path, BASE).origin === BASE ? path : fallback;
  } catch {
    return fallback;
  }
}
