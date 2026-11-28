import type { Metadata } from "next";

import { coreKeywords } from "@/config/seo";
import { siteConfig } from "@/config/site";
import type { ImageAsset } from "@/types/content";

const defaultImage: ImageAsset = {
  src: "/og.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
};

/**
 * Per-page metadata with complete Open Graph and Twitter tags. A page-level
 * `openGraph` object replaces the root one, so every page builds the full set.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle,
  image = defaultImage,
  article,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  /** Use the title as-is, without the "· TryGone" template. */
  absoluteTitle?: boolean;
  /** Social sharing image; defaults to the brand card. */
  image?: ImageAsset;
  article?: { publishedTime: string; section: string };
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${siteConfig.name}`;
  const images = [{ url: image.src, width: image.width, height: image.height, alt: image.alt }];
  const social = { siteName: siteConfig.name, locale: "en_US", url: path, title: fullTitle, description, images };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: Array.from(new Set([...coreKeywords, ...keywords])),
    alternates: { canonical: path },
    openGraph: article ? { ...social, type: "article", ...article } : { ...social, type: "website" },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
