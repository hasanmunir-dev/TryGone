import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, DM_Serif_Display } from "next/font/google";

import { ScrollThumb } from "@/components/layout/scroll-thumb";
import { JsonLd } from "@/components/shared/json-ld";
import { pageKeywords } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Used only for small handwritten annotations.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500"],
  preload: false,
});

const homeTitle = `${siteConfig.name} - ${siteConfig.tagline}`;

// Search console ownership tokens, set per environment and omitted when unset.
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  ...pageMetadata({ title: homeTitle, description: siteConfig.description, path: "/", keywords: pageKeywords.home, absoluteTitle: true }),
  // Canonical URLs are declared per page so none inherit the home page's.
  alternates: undefined,
  metadataBase: new URL(siteConfig.url),
  title: { default: homeTitle, template: `%s · ${siteConfig.name}` },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    ...(bingVerification && { other: { "msvalidate.01": bingVerification } }),
  },
  appleWebApp: { title: siteConfig.name, statusBarStyle: "black-translucent" },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#080808",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${dmSerif.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-(--radius) focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
        <ScrollThumb />
      </body>
    </html>
  );
}
