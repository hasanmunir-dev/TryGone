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

export type SolutionVisualKind =
  | "care"
  | "booking"
  | "assistant"
  | "realtime"
  | "billing"
  | "automation"
  | "pipeline";

export interface Solution {
  slug: string;
  /**
   * "product" is verified TryGone work. "showcase" illustrates how we would
   * engineer a class of problem and is never presented as a client project.
   */
  kind: "product" | "showcase";
  category: SolutionCategory;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  solution: { title: string; description: string }[];
  /** Service slugs involved. */
  services: string[];
  /** Verified technologies only (products). Leave empty for showcases. */
  technologies?: string[];
  visual: { type: "illustration"; kind: SolutionVisualKind } | { type: "image"; image: ImageAsset };
  externalUrl?: string;
}

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: ImageAsset;
  /** ISO date. */
  publishedAt: string;
  intro: string[];
  /** `closing` paragraphs follow the bullet points. */
  sections: { heading: string; paragraphs: string[]; points?: string[]; closing?: string[] }[];
  takeaways: string[];
  /** Service slugs the article relates to. */
  services: string[];
  /** Optional call to action at the end of the article. */
  link?: { label: string; href: string };
}
