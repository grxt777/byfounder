export const SITE = {
  name: "ByFounder",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://byfounder.app").replace(/\/$/, ""),
  description:
    "Real numbers from founders aged 18–26 making $3k–$50k a month with micro-SaaS, AI tools and mobile apps. Free stories, paid step-by-step blueprints.",
  x: "@byfounder",
};

export const PLANS = {
  month: { label: "Monthly", price: 29, per: "month", priceId: process.env.NEXT_PUBLIC_PADDLE_PRICE_MONTHLY || "" },
  year: { label: "Yearly", price: 149, per: "year", priceId: process.env.NEXT_PUBLIC_PADDLE_PRICE_YEARLY || "" },
} as const;

export type PlanKey = keyof typeof PLANS;

export const PACKAGES = [
  ["Newsletter slot", "$1,200", "One mention in the weekly email, top position"],
  ["Story sponsor", "$1,800", "Logo and a 30-second read in one story video and page"],
  ["Month package", "$4,500", "4 newsletters, 2 story videos, pinned in Discord"],
] as const;

export const LEGAL_ENTITY = process.env.NEXT_PUBLIC_LEGAL_ENTITY || "ByFounder";
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@byfounder.app";
