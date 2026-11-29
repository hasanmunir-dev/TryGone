import type { LucideIcon } from "lucide-react";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ServiceCategoryId =
  | "digital-engineering"
  | "ai-data"
  | "cybersecurity"
  | "cloud-infrastructure"
  | "quality-emerging";

export interface Capability {
  /** Anchor id on the service page. Must be unique across all services. */
  id: string;
  name: string;
  description: string;
}

export interface Service {
  slug: string;
  name: string;
  /** Compact label for tight spaces such as related-service lists. */
  shortName: string;
  category: ServiceCategoryId;
  icon: LucideIcon;
  image: ImageAsset;
  /** One-line summary used on listings. */
  summary: string;
  /** Headline on the service detail page. */
  headline: string;
  overview: string[];
  capabilities: Capability[];
  approach: { title: string; description: string }[];
  useCases: string[];
  related: string[];
}

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  challenges: string[];
  capabilities: string[];
  services: string[];
}

export type SolutionCategory =
  | "Healthcare Technology"
  | "Enterprise Software"
  | "Financial Technology"
  | "Digital Platforms"
  | "AI & Automation"
  | "Cloud & Infrastructure";

export interface Article {
  intro: string[];
  /** `closing` paragraphs follow the bullet points. */
  sections: { heading: string; paragraphs: string[]; points?: string[]; closing?: string[] }[];
  takeaways: string[];
}

export interface Solution extends Article {
  slug: string;
  category: SolutionCategory;
  title: string;
  summary: string;
  image: ImageAsset;
  capabilities: { title: string; description: string }[];
  /** Technologies typically used for this kind of system. */
  technologies: string[];
  /** Service slugs involved. */
  services: string[];
  /** References for outside figures and standards quoted in the article. */
  sources: { label: string; href: string }[];
}

export interface Insight extends Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: ImageAsset;
  /** ISO date. */
  publishedAt: string;
  /** Service slugs the article relates to. */
  services: string[];
  /** Optional call to action at the end of the article. */
  link?: { label: string; href: string };
}
