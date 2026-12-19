// All English interface text. ru.ts must have the same shape (checked by TypeScript).
// `ui` is sent to the browser, so it can only hold plain text. [before, accent, after]
// triples are headings whose middle part is set in the accent style.
export type Forms3 = readonly [string, string, string];
type Accent = readonly [string, string, string];

const en = {
  ui: {
    nav: { stories: "Stories", blueprints: "Blueprints", submit: "Share your story", sponsor: "Sponsor", account: "Account", login: "Log in", cta: "Get blueprints", open: "Open menu", close: "Close menu", language: "Language" },
    categories: { "Micro-SaaS": "Micro-SaaS", "AI wrapper": "AI wrapper", "Mobile app": "Mobile app", Other: "Other" },
    sending: "Sending…",
    email: "Email",
    newsletter: { label: "Get free stories" },
    dir: {
      search: "Search by idea, stack or channel", searchLabel: "Search stories", sortLabel: "Sort stories",
      mrr: "Highest revenue", new: "Newest", start: "Cheapest to start", age: "Youngest founder",
      filters: "Filters", all: "All", perMo: "/mo", count: "{n} of {total} stories · sample data", clear: "Clear filters",
      started: "Started with ${n}", to1k: "$1k/mo in {n} mo", perMonth: "per month", empty: "No stories match these filters.",
    },
    checkout: { month: "Get monthly", year: "Get yearly", soon: "Checkout opens soon. Leave your email and we’ll tell you first.", notify: "Notify me" },
    login: { google: "Continue with Google", apple: "Continue with Apple", or: "or with email", sent: "Check {email} for a sign-in link.", submit: "Email me a sign-in link", off: "Sign-in is not connected yet (Supabase keys missing).", fail: "Could not sign you in. Please try again." },
    poller: { slow: "Payment received. Paddle is taking longer than usual to confirm it. Refresh this page in a minute, or write to support if it still shows Free reader.", wait: "Payment received. Turning on your membership, this usually takes under a minute." },
    sponsorForm: { title: "Book a slot", note: "We reply within one business day.", company: "Company", site: "Website", email: "Work email", package: "Package", message: "What do you want builders to try?", submit: "Send request" },
    submitForm: { title: "Tell us about it", note: "Takes about 5 minutes.", name: "Name", age: "Age", what: "What did you build?", whatHint: "One sentence", type: "Type", mrr: "Monthly revenue (USD)", stack: "Stack", channel: "Where did the first 10 customers come from?", contact: "Email or X handle", submit: "Submit story" },
    packages: [
      ["Newsletter slot", "One mention in the weekly email, top position"],
      ["Story sponsor", "Logo and a 30-second read in one story video and page"],
      ["Month package", "4 newsletters, 2 story videos, pinned in Discord"],
    ] as readonly (readonly [string, string])[],
    model: {
      members: "Paying members: {n}", yearly: "Share on yearly plan: {n}%", sponsors: "Sponsors per month: {n}", deal: "Average sponsor deal (USD)", affiliate: "Affiliate income per month (USD)",
      parts: ["Monthly members", "Yearly members", "Sponsors", "Affiliate"], total: "Monthly revenue", reached: "Goal reached: {x} above $10,000.", short: "{x} short of $10,000.",
      note: "Yearly plans count as $149 ÷ 12 = $12.42 a month. At 200 members, every 10% that pick yearly lowers monthly revenue by about $330.",
    },
    error: { code: "Oops", h1: ["Something ", "broke on our side", ""] as Accent, lead: "Try again. If it keeps happening, the stories are still one click away.", retry: "Try again" },
    notFound: { h1: ["This page ", "doesn’t exist", ""] as Accent, lead: "The link may be old, or the story moved. The founders are still here.", browse: "Browse stories" },
    home: "Home",
  },
  months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  barsLabel: "Monthly revenue",
  plans: { month: { label: "Monthly", per: "month" }, year: { label: "Yearly", per: "year" } },
  meta: {
    title: "ByFounder: how young founders make $3k–$50k/mo",
    description: "Real numbers from founders aged 18–26 making $3k–$50k a month with micro-SaaS, AI tools and mobile apps. Free stories, paid step-by-step blueprints.",
    keywords: ["young founders", "micro SaaS ideas", "indie hackers", "AI startup ideas", "app revenue", "startup case studies", "how to make money online", "build in public"],
  },
  og: { title: "How 18–26 year-olds build $3k–$50k/mo internet businesses", sub: "Real numbers. Step-by-step blueprints.", story: "Founder story", started: "started with {x}", perMonth: "per month" },
  footer: { about: "Real revenue, real stacks, real first customers. Stories from founders aged 18–26.", product: "Product", submit: "Submit a story", legal: "Legal", terms: "Terms", privacy: "Privacy", refunds: "Refunds" },
  home: {
    new: "New", pill: "{name} hit {mrr}/mo at {age}",
    h1: ["How 18–26 year-olds build ", "$3k–$50k/mo", " internet businesses"] as Accent,
    lead: "Real numbers from young founders: age, stack, what it cost to start and where the first customers came from. Members get the blueprint to copy it.",
    proof: "One free story a week. No spam.",
    stats: ["founder stories", "combined monthly revenue", "average founder age", "average cost to start"],
    directory: "Directory", stories: "Founder stories", share: "Share yours",
    membership: "Membership", h2: ["Free story. ", "Paid blueprint.", ""] as Accent,
    lead2: "The story tells you what happened. The blueprint gives you the exact steps to do it yourself.",
    perks: [
      ["Step-by-step launch plan", "What they did in week 1, month 1 and month 3."],
      ["Copy-paste templates", "The cold emails, landing copy and DMs that worked."],
      ["Funnel with real conversion", "Visitors, trials and paid, with the actual rates."],
      ["Tool stack with costs", "Every tool they pay for and what it costs per month."],
      ["Founder AMA in Discord", "Ask the founder what the story left out."],
    ],
    cta: ["Stop guessing. ", "Copy what works.", ""] as Accent,
    ctaLead: "Every blueprint, every template and the founders on Discord. From $12.42 a month, cancel anytime.",
    read: "Read free stories",
  },
  story: {
    perMonth: "/month", perMo: "/mo", mom: "{n}% MoM", started: "Started with", first1k: "First $1k/mo", month: "Month {n}", firstSales: "First sales", team: "Team",
    metaTitle: "{title}: {mrr}/mo at {age}",
    metaDescription: "{name} ({age}) makes {mrr} a month. Started with {start}. Stack: {stack}. First customers: {channel}.",
    published: "Published {date}", at: " at ", video: "{name} talks about {title}",
    story: "The story", costs: "Monthly costs: ", margin: "Margin about {n}% before taxes.",
    blueprint: "Blueprint", copy: "Copy {name}’s path, step by step", funnel: "Funnel", templates: "Templates", ask: "Ask the founder", ama: "AMA thread in the members Discord, channel #{slug}.",
    locked: "{steps}, real funnel numbers, {templates} and a Discord AMA with {name}.",
    steps: ["{n} step", "{n} steps", "{n} steps"] as Forms3, templatesN: ["{n} template", "{n} templates", "{n} templates"] as Forms3,
    unlock: "Unlock from $12.42/mo", member: "I’m a member",
    founder: "Founder", location: "Location", revenue: "Revenue", type: "Type", stack: "Stack", affiliate: "Some tool links may be affiliate links.",
    getFull: "Get the full blueprint", getFullNote: "Steps, templates and funnel for this and every other story.", plans: "See plans", sample: "Sample story for development.",
    more: "More stories", all: "All stories", crumbs: "Breadcrumb",
  },
  pricing: {
    title: "Blueprints membership: $29/mo or $149/yr",
    description: "Unlock every founder blueprint: step-by-step launch plans, templates, funnel numbers and a members Discord. Pay with card, Apple Pay, Google Pay or PayPal.",
    eyebrow: "Pricing", h1: ["Copy the path, ", "not just the story", ""] as Accent,
    lead: "Stories stay free. Members get every blueprint, all templates and the Discord with the founders.",
    already: "You’re already a member.", manage: "Manage membership", save: "Save 57%", yearNote: "$12.42 a month, billed yearly", monthNote: "Billed monthly",
    features: {
      month: ["Every blueprint, a new one weekly", "Copy-paste templates and funnels", "Members Discord with founders", "Cancel anytime in one click"],
      year: ["Everything in monthly", "Monthly live founder AMA calls", "Early access to new stories", "Two blueprints you vote on each quarter"],
    },
    card: "Card",
    paddle: "Payments are processed by Paddle.com, our merchant of record, which handles sales tax and VAT. Prices in USD.", refund: "Refund policy",
    questions: "Questions",
    faq: [
      ["What is the difference between a story and a blueprint?", "Stories are free and tell what happened: the numbers, the stack, the first customers. Blueprints are for members and give the exact steps, templates and funnel numbers to repeat it."],
      ["Can I cancel anytime?", "Yes. Cancel from your account page in one click. You keep access until the end of the period you paid for."],
      ["Which payment methods do you accept?", "Card, Apple Pay, Google Pay and PayPal, depending on your device and country. Payments are processed by Paddle, our merchant of record."],
      ["Do you offer refunds?", "Yes, within 14 days of your first payment if the membership is not for you. See the refund policy for details."],
      ["Are the numbers real?", "Founders show a revenue screenshot on a call before we publish. They choose which numbers are public."],
    ],
  },
  login: { title: "Log in", h1: "Welcome to ByFounder", lead: "Log in or create an account. No password needed.", expired: "Sign-in link expired or failed. Try again.", agree: ["By continuing you agree to the ", "Terms", " and ", "Privacy Policy"] },
  account: {
    title: "Account", h1: "Your account", welcome: "Welcome in. Every blueprint is unlocked.", membership: "Membership", free: "Free reader", renews: "Renews or ends",
    update: "Update payment method", cancel: "Cancel membership", become: "Become a member", logout: "Log out",
    status: { active: "active", trialing: "trial", past_due: "payment overdue" } as Record<string, string>,
  },
  submit: {
    title: "Share your founder story", description: "Aged 18–26 and making $3k+ a month? Get featured on ByFounder with a written story, a short video and a blueprint revenue share.",
    eyebrow: "For founders", h1: ["18–26 and making $3k+/mo? ", "Tell us how.", ""] as Accent,
    lead: "We interview you, turn it into a story and a video, and build the blueprint with you. You choose which numbers are public.",
    steps: [["Send the basics", "Five minutes, the form on this page."], ["30-minute call", "We check the numbers with a revenue screenshot."], ["We publish", "A free written story and a short video."], ["You earn", "A share of blueprint revenue, every month."]],
  },
  sponsors: {
    title: "Sponsor ByFounder: reach young builders in the US", description: "Put your AI API, hosting or payments product in front of founders aged 18–26 who ship. Newsletter, story video and monthly packages.",
    eyebrow: "For sponsors", h1: ["Reach young builders ", "who ship", ""] as Accent,
    lead: "Our readers are 18–26, mostly in the US, and they buy tools: AI APIs, hosting, payments, no-code. Sponsors appear inside stories, not next to them.",
    note: "Audience numbers are shared on request once tracked.",
  },
  model: { title: "Revenue model", h1: "Path to $10k a month in 90 days", lead: "Internal planning tool. Move the sliders to see how members, the yearly share, sponsors and affiliate income add up." },
  legal: {
    eyebrow: "Legal", updated: "Last updated December 19, 2026", translation: "",
    privacy: {
      title: "Privacy policy", intro: "{entity} collects only what it needs to run ByFounder.",
      collect: "What we collect",
      items: [
        "Account: your email and, if you sign in with Google or Apple, the basic profile they share.",
        "Membership: status and renewal date received from Paddle. We never see or store card numbers.",
        "Forms: what you send in the newsletter, story submission and sponsor forms.",
        "Visits: page views, referring site, country, browser and loading speed, measured with Cloudflare Web Analytics.",
      ],
      who: "Who processes it", whoText: "Supabase (database and sign-in), Paddle (payments, as merchant of record), Cloudflare (visit statistics) and our hosting provider.",
      choices: "Your choices", choicesText: "Unsubscribe from any email with one click. To delete your account or data, email {email}.",
    },
    refunds: {
      title: "Refund policy",
      text: [
        "If ByFounder membership is not for you, request a full refund within 14 days of your first payment or of a yearly renewal.",
        "Refunds are processed by Paddle.com, our merchant of record. Contact Paddle through the link in your receipt email, or write to {email} and we will arrange it.",
        "After 14 days you can cancel at any time and keep access until the end of the paid period; that period is not refunded.",
      ],
    },
    terms: {
      title: "Terms of service", intro: "These terms govern your use of byfounder.app, operated by {entity}. By using the site you agree to them.",
      sections: [
        ["Service", "ByFounder publishes free founder stories and paid blueprints (guides, templates and access to a members community). Stories describe what individual founders did; results vary and nothing on the site is financial, legal or investment advice."],
        ["Membership and billing", "Memberships are sold as monthly ($29) or yearly ($149) subscriptions in USD and renew automatically until cancelled. Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders, and handles customer service inquiries and returns for payments.", "You can cancel any time from your account page; access continues until the end of the paid period."],
        ["Acceptable use", "Membership is for one person. Do not resell, republish or share blueprint content or templates outside the membership."],
        ["Submitted content", "If you submit your story, you confirm the numbers are accurate and give us permission to publish the parts you approve."],
        ["Contact", "{email}"],
      ] as readonly (readonly string[])[],
    },
  },
  actions: {
    thanks: "Thanks!", off: "Supabase is not configured yet.", save: "Could not save. Please try again.", email: "Enter a valid email.",
    waitlist: "You're on the list. We'll email you the moment checkout opens.", subscribed: "You're in. One story every week.",
    storyRequired: "Name, what you built and contact are required.", age: "ByFounder features founders aged 18–26.", mrr: "Enter monthly revenue in USD.", storyOk: "Thanks, {name}. We'll reach out within a week to set up a call.",
    sponsorRequired: "Company and a valid work email are required.", sponsorOk: "Thanks, {name}. We'll reply within 2 business days.",
  },
};

export type Dict = typeof en;
export default en;
