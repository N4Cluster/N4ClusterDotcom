import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Analytics } from "@/components/Analytics";
import { CookieConsent } from "@/components/CookieConsent";
import { UtmCapture } from "@/components/UtmCapture";
import { siteConfig } from "@/content/site/settings";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "./" },
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "local commerce infrastructure",
    "merchant-first ordering",
    "restaurant technology",
    "direct ordering platform",
    "local business growth",
    "N4Cluster",
  ],
  authors: [{ name: "N4Cluster" }],
  creator: "N4Cluster",
  openGraph: {
    type: "website",
    locale: "en_US",
    // No title/description/url here: they are not inherited per page, so a hardcoded
    // value would show on every route. Next derives them from each page's own
    // title, description and canonical.
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: "N4Cluster",
  url: siteConfig.url,
  // Square PNG (app/apple-icon.tsx): SVG logos are poorly supported by search engines.
  logo: `${siteConfig.url}/apple-icon`,
  founder: { "@id": `${siteConfig.url}${siteConfig.founder.path}` },
  description: siteConfig.description,
  sameAs: [siteConfig.social.twitter, siteConfig.social.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        {/* Keyboard users can jump past the nav; visible only while focused. */}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Analytics />
        <UtmCapture />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}
