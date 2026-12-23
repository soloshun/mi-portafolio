import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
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
  openGraph: {
    type: "website",
    url: "./",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Solomon Eshun. In search of the unknown." }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/hero-favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/favicon-hero.png", sizes: "512x512", type: "image/png" }],
  },
};

export const viewport: Viewport = { themeColor: "#0d0c0a" };

/** Tells search engines who this is. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Solo Shun",
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "Deepfield", url: "https://deepfield.africa/" },
  description: site.description,
  url: site.url,
  image: `${site.url}/img/speaking.jpeg`,
  sameAs: site.links.map((l) => l.href),
};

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
