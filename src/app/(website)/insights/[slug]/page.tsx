import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { InsightCard } from "@/components/insights/insight-card";
import { ArticleLayout } from "@/components/shared/article-layout";
import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { pageKeywords } from "@/config/seo";
import { features, siteConfig } from "@/config/site";
import { formatDate, getInsight, getLatestInsights, readingMinutes } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/structured-data";

// Every valid slug is prerendered and the proxy rejects the rest, so these pages
// don't need a loading shell during navigation.
export const instant = false;

export async function generateStaticParams() {
  return (await getLatestInsights()).map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const insight = await getInsight((await params).slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.title,
    description: insight.excerpt,
    path: `/insights/${insight.slug}`,
    keywords: [insight.category, ...pageKeywords.insights],
    image: insight.image,
    article: { publishedTime: insight.publishedAt, section: insight.category },
  });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const insight = features.insights ? await getInsight((await params).slug) : undefined;
  if (!insight) notFound();

  const others = (await getLatestInsights()).filter((other) => other.slug !== insight.slug);
  // Same-service articles first.
  const related = others
    .map((other) => ({ other, shared: other.services.filter((s) => insight.services.includes(s)).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(insight)} />
      <PageHero
        trail={[
          { name: "Insights", path: "/insights" },
          { name: insight.title, path: `/insights/${insight.slug}` },
        ]}
        title={insight.title}
        intro={insight.excerpt}
      >
        <span className="eyebrow rounded-full bg-paper px-3 py-1.5 text-forest-deep">{insight.category}</span>
        <p className="text-sm text-white/70">
          By {siteConfig.name} · <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time> · {readingMinutes(insight)} min read
        </p>
      </PageHero>

      <ArticleLayout article={insight} image={insight.image} services={insight.services} link={insight.link} />

      <section aria-labelledby="more-title" className="border-t border-line bg-offwhite py-20 md:py-28">
        <div className="container-page">
          <h2 id="more-title" className="text-headline">
            Keep reading
          </h2>
          <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map(({ other }) => (
              <li key={other.slug}>
                <InsightCard insight={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta service={insight.services[0]} />
    </>
  );
}
