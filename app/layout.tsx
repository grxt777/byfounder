import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { SITE } from "@/lib/site";
import AuthLink from "@/components/AuthLink";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import Reveal from "@/components/Reveal";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "ByFounder: how young founders make $3k–$50k/mo", template: "%s · ByFounder" },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["young founders", "micro SaaS ideas", "indie hackers", "AI startup ideas", "app revenue", "startup case studies", "how to make money online", "build in public"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US", url: "/", description: SITE.description },
  twitter: { card: "summary_large_image", site: SITE.x, creator: SITE.x },
  robots: { index: true, follow: true, "max-image-preview": "large" } as Metadata["robots"],
};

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
    { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: SITE.name, inLanguage: "en-US", publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

const NAV = [["/#stories", "Stories"], ["/pricing", "Blueprints"], ["/submit", "Share your story"], ["/sponsors", "Sponsor"]] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="top">
          <div className="wrap bar">
            <Link href="/" className="logo"><Logo size={34} />ByFounder</Link>
            <nav className="nav" aria-label="Main">
              {NAV.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
            </nav>
            <div className="actions">
              <AuthLink />
              <MobileMenu links={NAV} />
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
                <p className="note" style={{ marginTop: 14, maxWidth: 300 }}>Real revenue, real stacks, real first customers. Stories from founders aged 18–26.</p>
              </div>
              <div>
                <h4>Product</h4>
                <nav aria-label="Product">
                  <Link href="/#stories">Stories</Link>
                  <Link href="/pricing">Blueprints</Link>
                  <Link href="/submit">Submit a story</Link>
                  <Link href="/sponsors">Sponsor</Link>
                </nav>
              </div>
              <div>
                <h4>Legal</h4>
                <nav aria-label="Legal">
                  <Link href="/terms">Terms</Link>
                  <Link href="/privacy">Privacy</Link>
                  <Link href="/refunds">Refunds</Link>
                </nav>
              </div>
            </div>
            <p className="copy">© {new Date().getFullYear()} ByFounder</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
