import { serviceKeywords } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { wordCount } from "@/lib/insights";
import type { Insight } from "@/types/content";

/* schema.org builders. Only describe what is verified and true today. */

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

const ORGANIZATION = () => ({ "@id": absoluteUrl("/#organization") });

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: absoluteUrl("/brand/icon-512.png"), width: 512, height: 512 },
    image: absoluteUrl("/og.png"),
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    email: siteConfig.email,
    sameAs: siteConfig.socials.map((social) => social.href),
    knowsAbout: services.map((service) => service.name),
    contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: siteConfig.email, availableLanguage: ["English"] }],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Technology services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name, url: absoluteUrl(`/services/${service.slug}`) },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: ORGANIZATION(),
  };
}

export function serviceJsonLd(service: { name: string; summary: string; slug: string; capabilities: { name: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: ORGANIZATION(),
    keywords: serviceKeywords[service.slug]?.join(", "),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} capabilities`,
      itemListElement: service.capabilities.map((capability) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: capability.name } })),
    },
  };
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absoluteUrl(item.path) })),
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: absoluteUrl("/contact"),
    about: ORGANIZATION(),
  };
}

export function articleJsonLd(insight: Insight) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.excerpt,
    articleSection: insight.category,
    image: absoluteUrl(insight.image.src),
    url: absoluteUrl(`/insights/${insight.slug}`),
    datePublished: insight.publishedAt,
    wordCount: wordCount(insight),
    mainEntityOfPage: absoluteUrl(`/insights/${insight.slug}`),
    author: ORGANIZATION(),
    publisher: ORGANIZATION(),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
