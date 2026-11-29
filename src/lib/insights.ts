import { insights } from "@/data/insights";
import type { Article, Insight } from "@/types/content";

export const insightCategories = [
  "Artificial Intelligence",
  "Software Engineering",
  "Cybersecurity",
  "Cloud & DevOps",
  "Technology Trends",
  "Company Updates",
  "Engineering Insights",
] as const;

/*
 * The single read path for editorial content.
 * TODO: Connect a CMS here (and add `"use cache"` with a cacheLife) when one
 * exists; pages and the sitemap read through these functions. The proxy reads
 * the slugs from the data file directly, so update it at the same time.
 */

export async function getLatestInsights(): Promise<Insight[]> {
  return insights;
}

export async function getInsight(slug: string): Promise<Insight | undefined> {
  return insights.find((insight) => insight.slug === slug);
}

export function wordCount(article: Article) {
  return [
    ...article.intro,
    ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.points ?? []), ...(section.closing ?? [])]),
    ...article.takeaways,
  ]
    .join(" ")
    .split(/\s+/).length;
}

export const readingMinutes = (article: Article) => Math.max(1, Math.ceil(wordCount(article) / 220));

export const formatDate = (iso: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(Date.parse(iso));
