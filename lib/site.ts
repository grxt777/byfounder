export const SITE = {
  name: "ByFounder",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://byfounder.app").replace(/\/$/, ""),
  x: "@byfounder",
};

export const PLANS = {
  month: { price: 29, priceId: process.env.NEXT_PUBLIC_PADDLE_PRICE_MONTHLY || "" },
  year: { price: 149, priceId: process.env.NEXT_PUBLIC_PADDLE_PRICE_YEARLY || "" },
} as const;

export type PlanKey = keyof typeof PLANS;

// English names are what we store; visitors see lib/dict (ui.packages, same order).
export const PACKAGES = [
  ["Newsletter slot", "$1,200"],
  ["Story sponsor", "$1,800"],
  ["Month package", "$4,500"],
] as const;

export const LEGAL_ENTITY = process.env.NEXT_PUBLIC_LEGAL_ENTITY || "ByFounder";
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@byfounder.app";
// Public by design: it is visible in the page source.
export const CF_ANALYTICS_TOKEN = "30178b84c7bb4c1fa2a19dc4c44710ad";

// The cohort takes payments once Paddle is connected. Until then the site says "waitlist".
export const COHORT_OPEN = Boolean(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN);
