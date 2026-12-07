import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import "@/styles/globals.css";
import { siteConfig } from "@/lib/siteConfig";
import { CONSENT_DEFAULT_SCRIPT, GA_ID, GTM_ID } from "@/lib/gtag";
import { PromotionalBar } from "@/components/layout/promotional-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { MotionProvider } from "@/components/layout/motion-provider";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { SiteJsonLd } from "@/components/seo/json-ld";

// Self-hosted at build time: what you see locally is what visitors get.
// Barlow is drawn from California licence plates and highway signs: a
// natural fit for a car business. Condensed cut for titles, regular for text.
const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} – ${siteConfig.tagline}`;

/**
 * Site-wide defaults. Each page sets its own title/description/canonical/OG
 * through `pageMetadata()` in lib/seo.ts — never set `alternates.canonical`
 * here, or every page would declare the home page as its canonical.
 */
export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s – ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "automotive",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Let Google show long snippets, large image previews and full video
      // previews: this is what AI Overviews and answer boxes are built from.
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: defaultTitle,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
  other: {
    // Legacy geo tags still read by some local-search and AI crawlers.
    "geo.region": `FR-${siteConfig.departmentCode}`,
    "geo.placename": siteConfig.city,
    "geo.position": `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
    ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        {/* Consent Mode v2 default (denied). Inline in <head> so it runs before any Google tag. */}
        <script
          id="consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }}
        />
      </head>
      <GoogleTagManager gtmId={GTM_ID} />
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <MotionProvider>
          <SiteJsonLd />
          <PromotionalBar />
          <SiteHeader />
          <main id="contenu" className="w-full flex-1">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppFloat />
          <ConsentBanner />
        </MotionProvider>
      </body>
      <GoogleAnalytics gaId={GA_ID} />
    </html>
  );
}
