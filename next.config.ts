import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";
const supabase = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
const supabaseWs = supabase.replace(/^https:/, "wss:");

// Paddle.js loads from cdn.paddle.com and opens checkout in a frame on
// buy.paddle.com / sandbox-buy.paddle.com. vercel.live is the toolbar Vercel
// adds to preview deployments. cloudflareinsights.com is Cloudflare Web Analytics.
const csp = [
  "default-src 'self'",
  // Next.js inlines small scripts for hydration and the JSON-LD blocks.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://cdn.paddle.com https://public.profitwell.com https://static.cloudflareinsights.com https://vercel.live`,
  "style-src 'self' 'unsafe-inline' https://cdn.paddle.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${supabase} ${supabaseWs} https://*.paddle.com https://*.profitwell.com https://cloudflareinsights.com https://vercel.live wss://ws-us3.pusher.com`.replace(/\s+/g, " ").trim(),
  "frame-src https://buy.paddle.com https://sandbox-buy.paddle.com https://vercel.live",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self \"https://buy.paddle.com\" \"https://sandbox-buy.paddle.com\")" },
];

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default config;
