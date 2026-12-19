// Sample stories for development. Replace with real, verified founder data
// (or move to a Supabase "stories" table) before launch.

export type Category = "Micro-SaaS" | "AI wrapper" | "Mobile app";

export type Blueprint = {
  steps: string[];
  templates: string[];
  funnel: string[];
};

export type Story = {
  slug: string;
  name: string;
  age: number;
  color: string;
  photo?: string; // e.g. "/founders/maya.jpg", square, at least 256px
  video?: string; // e.g. "/founders/maya.mp4", vertical 9:16, a few seconds, plays muted
  category: Category;
  title: string;
  city: string;
  mrr: number;
  months: number[]; // last 6 months of revenue, oldest first
  startCost: number;
  monthsTo1k: number;
  team: string;
  stack: string[];
  channel: string;
  costs: [string, number][];
  hook: string;
  story: string[];
  published: string; // YYYY-MM-DD
  blueprint: Blueprint; // members only, never sent to the client unless subscribed
};

export type StoryCard = Omit<Story, "blueprint" | "story" | "costs">;

export const CATEGORIES: Category[] = ["Micro-SaaS", "AI wrapper", "Mobile app"];
export const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const STORIES: Story[] = [
  {
    slug: "ai-cold-email-shopify", name: "Maya R.", age: 21, color: "#4f46e5", category: "AI wrapper",
    title: "An AI cold-email writer for Shopify stores", city: "Austin, TX", mrr: 14200,
    months: [900, 2100, 3800, 6400, 9900, 14200], startCost: 340, monthsTo1k: 2, team: "Solo",
    stack: ["Next.js", "Supabase", "OpenAI API", "Paddle", "Resend"], channel: "Build-in-public threads on X",
    costs: [["OpenAI API", 1850], ["Hosting", 120], ["Email sending", 90], ["Tools", 140]],
    hook: "She wrote cold emails by hand for 10 Shopify stores, then turned the prompt into a product.",
    story: [
      "Maya was a junior studying marketing when she started freelancing cold email for DTC brands. Each sequence took her four hours.",
      "She wrapped her process in a prompt, put a payment link behind a form, and sold the first 12 seats before writing real code.",
      "The product grew on X: every Friday she posted the week's numbers, including the bad ones.",
    ],
    published: "2026-12-10",
    blueprint: {
      steps: ["Find a task you already sell as a service and time it", "Pre-sell 10 seats with a payment link before building", "Ship a one-screen MVP in Next.js + Supabase in 14 days", "Post weekly revenue threads on X with screenshots", "Add an annual plan at month 3"],
      templates: ["Cold email sequence (5 steps)", "Pre-sale landing page copy", "Weekly build-in-public thread", "Onboarding email flow"],
      funnel: ["X thread: 40k views", "Profile clicks: 2,100", "Landing visits: 1,300", "Trials: 210", "Paid: 64"],
    },
  },
  {
    slug: "habit-tracker-ios", name: "Dev P.", age: 19, color: "#2f6bff", category: "Mobile app",
    title: "A minimalist habit tracker for iOS", city: "Columbus, OH", mrr: 6800,
    months: [300, 800, 1900, 3200, 5100, 6800], startCost: 99, monthsTo1k: 3, team: "Solo",
    stack: ["SwiftUI", "RevenueCat", "Firebase", "Superwall"], channel: "TikTok UGC slideshows",
    costs: [["Apple dev account", 8], ["UGC creators", 600], ["Firebase", 25], ["Tools", 60]],
    hook: "He paid three college students $20 per TikTok slideshow. One of them hit 1.2M views.",
    story: [
      "Dev built the app in his freshman dorm after every habit app he tried felt like a spreadsheet.",
      "He skipped ads and used slideshow TikToks with one hook: apps that fixed my life in college.",
      "A paywall test with a weekly plan doubled revenue in one month.",
    ],
    published: "2026-12-03",
    blueprint: {
      steps: ["Clone the core loop of a top-50 app, cut everything else", "Launch with a hard paywall and a 3-day trial", "Hire 3 UGC creators on a per-post fee", "Run paywall A/B tests every two weeks", "Localize the App Store listing into 5 languages"],
      templates: ["UGC creator brief", "Slideshow hook bank (60 hooks)", "Paywall screen layouts", "App Store keyword sheet"],
      funnel: ["TikTok views: 3.1M", "Installs: 18,400", "Trial starts: 2,300", "Paid: 610"],
    },
  },
  {
    slug: "invoice-reminders-freelancers", name: "Lucas M.", age: 24, color: "#11a37f", category: "Micro-SaaS",
    title: "Automatic invoice reminders for freelancers", city: "Denver, CO", mrr: 22400,
    months: [4200, 7800, 11300, 15600, 19100, 22400], startCost: 180, monthsTo1k: 4, team: "Solo + 1 contractor",
    stack: ["Ruby on Rails", "Postgres", "Postmark", "Render"], channel: "SEO pages + Reddit answers",
    costs: [["Hosting", 210], ["Email sending", 160], ["Contractor", 2400], ["SEO tools", 130]],
    hook: "He answered 300 Reddit threads about late-paying clients before he had a product.",
    story: [
      "Lucas was a freelance designer chasing $9k in unpaid invoices when he wrote a script to nag clients politely.",
      "The script became a product, and the Reddit answers became his first 50 customers.",
      "Programmatic SEO pages now bring 70% of signups.",
    ],
    published: "2026-11-26",
    blueprint: {
      steps: ["Collect 100 real complaints from Reddit and forums", "Answer them for free and link to a waitlist", "Build only the reminder engine, no dashboard at first", "Publish 200 programmatic SEO pages", "Raise prices once churn is under 4%"],
      templates: ["Reddit answer formats", "Programmatic SEO page template", "Pricing page", "Churn survey"],
      funnel: ["Organic visits: 48k/mo", "Signups: 1,900", "Activated: 820", "Paid: 290"],
    },
  },
  {
    slug: "ai-headshots-realtors", name: "Aisha K.", age: 22, color: "#0f766e", category: "AI wrapper",
    title: "AI headshots for real estate agents", city: "Atlanta, GA", mrr: 48500,
    months: [2600, 9400, 18200, 27900, 39000, 48500], startCost: 450, monthsTo1k: 1, team: "2 cofounders",
    stack: ["Python", "Replicate", "Vercel", "Zapier"], channel: "Realtor Facebook groups",
    costs: [["GPU inference", 6200], ["Hosting", 300], ["Ad tests", 1500], ["Tools", 220]],
    hook: "One post in a 90k-member realtor Facebook group brought in $11k in a weekend.",
    story: [
      "Aisha's mom is a realtor who paid $400 for headshots she hated.",
      "Aisha trained a model on 20 selfies, delivered 40 headshots overnight, and her mom's office asked for the same.",
      "The niche did the marketing: realtors post their headshots everywhere.",
    ],
    published: "2026-11-19",
    blueprint: {
      steps: ["Pick a niche that needs photos to make money", "Deliver the result by hand to 10 people first", "Post before/after in niche Facebook groups", "Add a team plan for brokerages", "Upsell yearly brand kits"],
      templates: ["Facebook group post scripts", "Brokerage outreach email", "Before/after carousel", "Upsell flow"],
      funnel: ["Group post reach: 120k", "Site visits: 9,800", "Orders: 1,240", "Team plans: 38"],
    },
  },
  {
    slug: "linkedin-rewriter-extension", name: "Jordan T.", age: 18, color: "#7c3aed", category: "Micro-SaaS",
    title: "A Chrome extension that rewrites LinkedIn posts", city: "San Diego, CA", mrr: 3400,
    months: [0, 200, 700, 1500, 2400, 3400], startCost: 20, monthsTo1k: 4, team: "Solo",
    stack: ["Plasmo", "TypeScript", "OpenAI API"], channel: "LinkedIn posts about the tool itself",
    costs: [["OpenAI API", 380], ["Chrome store fee", 5], ["Tools", 40]],
    hook: "He built it the summer after high school and got the first 100 users from his own LinkedIn.",
    story: [
      "Jordan noticed every LinkedIn post from his school's alumni sounded the same.",
      "He shipped a free extension, then added a $9 plan once people hit the daily limit.",
      "Every post written with the tool carried a small credit line, which became the main channel.",
    ],
    published: "2026-11-12",
    blueprint: {
      steps: ["Ship a free extension with a daily limit", "Add a credit line to outputs", "Gate power features behind $9/mo", "Post daily on LinkedIn with before/after", "Submit to 20 extension directories"],
      templates: ["Chrome Web Store listing", "Free-limit upgrade modal", "LinkedIn post calendar", "Directory list (20 sites)"],
      funnel: ["Installs: 9,200", "Weekly active: 3,100", "Hit limit: 1,400", "Paid: 380"],
    },
  },
  {
    slug: "photo-calorie-counter", name: "Ethan W.", age: 20, color: "#0891b2", category: "Mobile app",
    title: "A calorie counter that works from a photo", city: "Miami, FL", mrr: 31000,
    months: [1800, 5200, 9800, 16400, 23500, 31000], startCost: 260, monthsTo1k: 1, team: "Solo + designer",
    stack: ["React Native", "Expo", "RevenueCat", "OpenAI Vision", "Supabase"], channel: "TikTok + Instagram Reels creators",
    costs: [["Vision API", 4100], ["Creators", 3800], ["Supabase", 75], ["Tools", 90]],
    hook: "His first video was him photographing a burrito bowl. It got 2.4M views.",
    story: [
      "Ethan was bulking and hated logging every ingredient.",
      "He shipped a photo-to-macros MVP in Expo in 10 days.",
      "He now runs 25 creators on a fixed fee plus a bonus per 100k views.",
    ],
    published: "2026-11-05",
    blueprint: {
      steps: ["Film yourself using the app on real food", "Turn the best format into a creator brief", "Pay creators per post plus view bonuses", "Use a soft paywall after 3 scans", "Push yearly plans at the first scan"],
      templates: ["Creator contract", "Creator brief", "Hook formats", "Yearly-plan paywall"],
      funnel: ["Video views: 22M", "Installs: 96k", "Trials: 11k", "Paid: 2,300"],
    },
  },
  {
    slug: "waitlist-widget-referrals", name: "Sofia L.", age: 25, color: "#db2777", category: "Micro-SaaS",
    title: "A waitlist widget with referral rewards", city: "Brooklyn, NY", mrr: 9100,
    months: [1100, 2300, 3900, 5600, 7400, 9100], startCost: 60, monthsTo1k: 2, team: "Solo",
    stack: ["SvelteKit", "Cloudflare", "D1"], channel: "Product Hunt + indie communities",
    costs: [["Cloudflare", 40], ["Email", 60], ["Tools", 80]],
    hook: "She launched on Product Hunt with a waitlist built on her own widget.",
    story: [
      "Sofia built the widget for her own app's launch, and the waitlist beat the app.",
      "She dropped the app and sold the widget.",
      "Every waitlist page shows a Powered by badge, which brings 40% of new users.",
    ],
    published: "2026-10-29",
    blueprint: {
      steps: ["Use your own tool to launch your tool", "Add a Powered by badge on the free plan", "Launch on Product Hunt on a Tuesday", "Post in 10 indie communities with real numbers", "Add usage-based pricing above 5k signups"],
      templates: ["Product Hunt launch checklist", "Badge copy", "Community post template", "Usage pricing table"],
      funnel: ["Badge clicks: 6,800", "Signups: 2,400", "Paid: 410"],
    },
  },
  {
    slug: "discord-meeting-notes-bot", name: "Kenji S.", age: 23, color: "#65a30d", category: "AI wrapper",
    title: "AI meeting notes for Discord voice channels", city: "Seattle, WA", mrr: 5200,
    months: [400, 900, 1700, 2800, 4000, 5200], startCost: 110, monthsTo1k: 3, team: "Solo",
    stack: ["Node.js", "Discord.js", "Whisper", "Claude API"], channel: "Bot directories + gaming servers",
    costs: [["Transcription", 520], ["LLM API", 310], ["VPS", 40]],
    hook: "He added the bot to his own study server, and 30 other servers asked for it in a week.",
    story: [
      "Kenji's study group kept forgetting what they agreed on in voice calls.",
      "He wrote a bot that summarized each call and posted it in a channel.",
      "Server owners pay; members spread it.",
    ],
    published: "2026-10-22",
    blueprint: {
      steps: ["Solve a problem in your own community", "List on 5 bot directories", "Charge server owners, not members", "Add a summary footer with an invite link", "Offer annual plans to big servers"],
      templates: ["Bot directory listing", "Server-owner pitch DM", "Pricing by server size", "Summary footer"],
      funnel: ["Servers added: 3,400", "Active: 1,100", "Paid: 260"],
    },
  },
];

export const getStory = (slug: string) => STORIES.find((s) => s.slug === slug);

export const toCard = ({ blueprint, story, costs, ...card }: Story): StoryCard => card;

export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
// One decimal so the short form never disagrees with the full number
// ($48,500 -> $48.5k, not $49k).
export const short = (n: number) =>
  n >= 1000 ? "$" + (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : "$" + Math.round(n);
export const initials = (n: string) => n.split(" ").map((w) => w[0]).join("");
