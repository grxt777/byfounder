import type { Lang } from "./i18n";
import type { Brand } from "./brands";

// Real founders, with figures taken from the linked source. Age and revenue are as of `date`.
// They are not ByFounder members, and the page says so. Add a case only with a public source.
type T = Record<Lang, string>;
export type Case = {
  app: string; founder: string; age: number; niche: T; what: T; mrr: string; per: T; time: T; channel: T;
  stack: Brand[]; source: string; url: string; date: T; icon: string; hue: string; // icon: the product's own app icon; hue: tint of the founder's initials badge
};

export const CASES: Case[] = [
  {
    app: "Cal AI", founder: "Zach Yadegari", age: 18, icon: "/apps/cal-ai.jpg", hue: "#475569",
    niche: { en: "Health and AI", ru: "Здоровье и AI" },
    what: { en: "Counts calories from a photo of your food. Started with a few friends and short videos, now a team of 30.", ru: "Считает калории по фото еды. Начинали с друзьями и коротких видео, теперь в команде 30 человек." },
    mrr: "$1.4M", per: { en: "gross profit / mo", ru: "валовой прибыли / мес" }, time: { en: "16 months", ru: "16 месяцев" },
    channel: { en: "TikTok and influencers", ru: "TikTok и блогеры" }, stack: ["tiktok"],
    source: "CNBC", url: "https://www.cnbc.com/2025/09/06/cal-ai-how-a-teenage-ceo-built-a-fast-growing-calorie-tracking-app.html", date: { en: "Sep 2025", ru: "сен 2025" },
  },
  {
    app: "Snag", founder: "Benjamin Chen", age: 20, icon: "/apps/snag.jpg", hue: "#2563eb",
    niche: { en: "Shopping", ru: "Покупки" },
    what: { en: "An NYU student who built 45+ apps before this one took off.", ru: "Студент NYU. До этого приложения выпустил больше 45 других." },
    mrr: "$30K", per: { en: "/ mo", ru: "/ мес" }, time: { en: "under 4 months", ru: "меньше 4 месяцев" },
    channel: { en: "Creator videos, then paid ads", ru: "Видео авторов, затем реклама" }, stack: ["cursor", "claude"],
    source: "Starter Story", url: "https://www.starterstory.com/snag", date: { en: "Jun 2026", ru: "июн 2026" },
  },
  {
    app: "CutCoach", founder: "Ethan Cajigas", age: 19, icon: "/apps/cutcoach.jpg", hue: "#0f766e",
    niche: { en: "Sports", ru: "Спорт" },
    what: { en: "Weight-cut coach for wrestlers. First testers came from his own club.", ru: "Помогает борцам сгонять вес. Первые тестеры были из его же клуба." },
    mrr: "$20K", per: { en: "/ mo", ru: "/ мес" }, time: { en: "6 months", ru: "6 месяцев" },
    channel: { en: "Small niche influencers", ru: "Небольшие нишевые блогеры" }, stack: ["cursor", "openai", "supabase", "vercel", "figma"],
    source: "Starter Story", url: "https://www.starterstory.com/ethan", date: { en: "Apr 2026", ru: "апр 2026" },
  },
  {
    app: "Payout", founder: "Connor Burd", age: 23, icon: "/apps/payout.jpg", hue: "#4338ca",
    niche: { en: "Built with AI", ru: "Собрано с AI" },
    what: { en: "Finds class action money you can claim. Built in 14 days.", ru: "Находит выплаты по коллективным искам. Собрано за 14 дней." },
    mrr: "$20K", per: { en: "/ mo", ru: "/ мес" }, time: { en: "50 days", ru: "50 дней" },
    channel: { en: "Influencers and creator videos", ru: "Блогеры и видео авторов" }, stack: ["claude", "cursor", "expo", "github", "revenuecat"],
    source: "Starter Story", url: "https://www.starterstory.com/connor", date: { en: "Oct 2025", ru: "окт 2025" },
  },
  {
    app: "Puff Count", founder: "Steven Cravotta", age: 24, icon: "/apps/puff-count.jpg", hue: "#0369a1",
    niche: { en: "Habits", ru: "Привычки" },
    what: { en: "Helps people quit vaping. Idea from college, later sold to an app studio.", ru: "Помогает бросить вейп. Идея из колледжа, позже продано студии приложений." },
    mrr: "$40K", per: { en: "/ mo", ru: "/ мес" }, time: { en: "3 years", ru: "3 года" },
    channel: { en: "Organic TikTok", ru: "TikTok без рекламы" }, stack: ["tiktok", "revenuecat"],
    source: "Starter Story", url: "https://www.starterstory.com/puff-count-breakdown", date: { en: "Oct 2024", ru: "окт 2024" },
  },
];
