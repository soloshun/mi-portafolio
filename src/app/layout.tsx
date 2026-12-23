import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Facts } from "@/components/Facts";
import { card, everywhere } from "@/content/seo";
import { site } from "@/content/site";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "./" },
  creator: site.name,
  openGraph: { type: "website", ...card(site.title, site.description) },
  /** Lets search results show large photos and as much text as they like. */
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/hero-favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/favicon-hero.png", sizes: "512x512", type: "image/png" }],
  },
};

export const viewport: Viewport = { themeColor: "#0d0c0a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The font variables go on <html> so that :root in globals.css can read them.
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="bar">
          <div className="wrap">
            <Link className="bar-name" href="/">
              {site.name}
            </Link>
            <nav aria-label="Main">
              <Link href="/#work">Work</Link>
              <Link href="/#research">Research</Link>
              <Link href="/#writing">Writing</Link>
              <Link href="/gallery" lang="es">Galería</Link>
            </nav>
          </div>
        </header>
        {children}
        <Facts graph={everywhere} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
