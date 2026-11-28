import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { InsightCard } from "@/components/insights/insight-card";
import { InsightsBrowser } from "@/components/insights/insights-browser";
import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { pageKeywords } from "@/config/seo";
import { features } from "@/config/site";
import { photos } from "@/data/images";
import { getLatestInsights, insightCategories } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import { itemListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description: "Practical articles from TryGone on AI, software engineering, cybersecurity, cloud, DevOps and technology decisions.",
  path: "/insights",
  keywords: pageKeywords.insights,
});

export default async function InsightsPage() {
  if (!features.insights) notFound();

  const insights = await getLatestInsights();
  const categories = insightCategories.filter((name) => insights.some((insight) => insight.category === name));

  return (
    <>
      <JsonLd data={itemListJsonLd("TryGone insights", insights.map((insight) => ({ name: insight.title, path: `/insights/${insight.slug}` })))} />
      <PageHero
        trail={[{ name: "Insights", path: "/insights" }]}
        title="Insights"
        intro="Practical thinking on artificial intelligence, software engineering, security, cloud and the way good teams build."
        image={photos.sketches}
      />
      <section aria-label="Articles" className="section-y">
        <div className="container-page">
          <h2 className="sr-only">All articles</h2>
          <InsightsBrowser
            categories={categories}
            items={insights.map((insight) => ({ slug: insight.slug, category: insight.category, card: <InsightCard insight={insight} /> }))}
          />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
