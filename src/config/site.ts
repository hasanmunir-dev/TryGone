/**
 * Site-wide facts. Only put verified information here: these values feed the
 * footer, contact details, metadata and structured data.
 * Source for contact details and profiles: the live talent platform.
 */
export const siteConfig = {
  name: "TryGone",
  tagline: "Where engineering meets innovation.",
  description:
    "TryGone is a technology and software engineering company offering custom software development, AI and machine learning, cybersecurity, cloud, DevOps, networking, IoT and quality assurance services.",
  /** This site's public origin. Override with NEXT_PUBLIC_SITE_URL per environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trygone.com",
  email: "info@trygone.com",
  location: "Remote-first organization",
  /** Bump when page content changes; used for sitemap `lastModified`. */
  contentUpdated: "2026-11-28",
  talentUrl: "https://talent.trygone.com/",
  /** Add a profile only once it exists and is confirmed. */
  socials: [
    { platform: "LinkedIn", href: "https://www.linkedin.com/company/trygone-com" },
    { platform: "GitHub", href: "https://github.com/trygone" },
  ],
} as const;

export const features = {
  /**
   * Shows the homepage section, navigation links and /insights routes. Articles
   * live in src/data/insights.ts. Set to false to hide Insights.
   */
  insights: true,
};
