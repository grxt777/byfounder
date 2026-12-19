import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { CF_ANALYTICS_TOKEN, SITE } from "@/lib/site";
import { getDict, pageLang, type LangParams } from "@/lib/dict";
import { LANGS, isLang } from "@/lib/i18n";
import AuthLink from "@/components/AuthLink";
import { I18nProvider, LLink as Link } from "@/components/I18n";
import LangSwitch from "@/components/LangSwitch";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import Reveal from "@/components/Reveal";
import "../globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
// Instrument Serif has no Cyrillic. Not preloaded, so English pages never fetch it.
const serifRu = Playfair_Display({ subsets: ["cyrillic"], weight: "400", style: ["italic"], variable: "--font-serif-ru", display: "swap", preload: false });

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, d } = await pageLang(params);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: d.meta.title, template: "%s · ByFounder" },
    description: d.meta.description,
    applicationName: SITE.name,
    keywords: d.meta.keywords,
    openGraph: { type: "website", siteName: SITE.name, locale: lang === "ru" ? "ru_RU" : "en_US", description: d.meta.description },
    twitter: { card: "summary_large_image", site: SITE.x, creator: SITE.x },
    robots: { index: true, follow: true, "max-image-preview": "large" } as Metadata["robots"],
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#090a0f" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/icon.svg`, areaServed: "US" },
    { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: SITE.name, inLanguage: ["en-US", "ru"], publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

export default async function RootLayout({ children, params }: LangParams & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = getDict(lang);
  const n = d.ui.nav;
  const nav = [["/#stories", n.stories], ["/pricing", n.blueprints], ["/submit", n.submit], ["/sponsors", n.sponsor]] as const;
  return (
    <html lang={lang === "ru" ? "ru" : "en-US"} className={`${sans.variable} ${mono.variable} ${serif.variable} ${serifRu.variable}`}>
      <body>
        <I18nProvider lang={lang} t={d.ui}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="top">
          <div className="wrap bar">
            <Link href="/" className="logo"><Logo size={34} />ByFounder</Link>
            <nav className="nav" aria-label="Main">
              {nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
            </nav>
            <div className="actions">
              <LangSwitch />
              <AuthLink />
              <MobileMenu links={nav} />
            </div>
          </div>
        </header>
        <main>{children}</main>
        <Reveal />
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Link href="/" className="logo"><Logo size={34} />ByFounder</Link>
                <p className="note" style={{ marginTop: 14, maxWidth: 300 }}>{d.footer.about}</p>
              </div>
              <div>
                <h4>{d.footer.product}</h4>
                <nav aria-label={d.footer.product}>
                  <Link href="/#stories">{n.stories}</Link>
                  <Link href="/pricing">{n.blueprints}</Link>
                  <Link href="/submit">{d.footer.submit}</Link>
                  <Link href="/sponsors">{n.sponsor}</Link>
                </nav>
              </div>
              <div>
                <h4>{d.footer.legal}</h4>
                <nav aria-label={d.footer.legal}>
                  <Link href="/terms">{d.footer.terms}</Link>
                  <Link href="/privacy">{d.footer.privacy}</Link>
                  <Link href="/refunds">{d.footer.refunds}</Link>
                </nav>
              </div>
            </div>
            <p className="copy">© {new Date().getFullYear()} ByFounder</p>
          </div>
        </footer>
        </I18nProvider>
        {/* Cloudflare Web Analytics. Live site only, so local and preview visits don't count. */}
        {process.env.VERCEL_ENV === "production" && (
          <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })} />
        )}
      </body>
    </html>
  );
}
