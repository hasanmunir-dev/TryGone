import type { MetadataRoute } from "next";

import { features, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { getLatestInsights } from "@/lib/insights";
import { absoluteUrl } from "@/lib/structured-data";

type Entry = MetadataRoute.Sitemap[number];

/** Only indexable pages belong here. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entry = (path: string, priority: number, changeFrequency: Entry["changeFrequency"], images?: string[], lastModified: string = siteConfig.contentUpdated): Entry => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
    ...(images && { images: images.map(absoluteUrl) }),
  });

  const articles = features.insights ? await getLatestInsights() : [];

  return [
    entry("/", 1, "weekly", ["/og.png"]),
    entry("/services", 0.9, "monthly"),
    ...services.map((service) => entry(`/services/${service.slug}`, 0.8, "monthly", [service.image.src])),
    entry("/solutions", 0.8, "monthly"),
    ...solutions.map((solution) =>
      entry(`/solutions/${solution.slug}`, solution.kind === "product" ? 0.7 : 0.5, "monthly", solution.visual.type === "image" ? [solution.visual.image.src] : undefined),
    ),
    entry("/industries", 0.7, "monthly"),
    entry("/about", 0.7, "monthly"),
    entry("/careers", 0.7, "weekly"),
    entry("/contact", 0.8, "yearly"),
    ...(articles.length > 0 ? [entry("/insights", 0.6, "weekly")] : []),
    ...articles.map((article) => entry(`/insights/${article.slug}`, 0.5, "yearly", [article.image.src], article.publishedAt)),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ];
}
