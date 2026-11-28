import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InsightCard } from "@/components/insights/insight-card";
import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { features, siteConfig } from "@/config/site";
import { getService } from "@/data/services";
import { formatDate, getInsight, getLatestInsights, readingMinutes } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/structured-data";

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const TAKEAWAYS = "Key takeaways";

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
  const contents = [...insight.sections.map((section) => section.heading), TAKEAWAYS];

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

      <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="In this article" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <p className="eyebrow text-muted-foreground">In this article</p>
            <ul className="mt-4 border-l border-line">
              {contents.map((heading) => (
                <li key={heading}>
                  <a href={`#${anchor(heading)}`} className="block border-l-2 border-transparent py-2 pl-4 text-sm text-muted-foreground transition-colors hover:border-clay hover:text-ink">
                    {heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="lg:col-span-8 lg:col-start-5 xl:col-span-7">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-sage-soft">
            <Image src={insight.image.src} alt={insight.image.alt} fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>

          <div className="mt-12 space-y-5">
            {insight.intro.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? "font-serif text-title text-forest-deep" : "text-lede text-ink/80"}>
                {paragraph}
              </p>
            ))}
          </div>

          {insight.sections.map((section) => (
            <section key={section.heading} id={anchor(section.heading)} className="mt-14">
              <h2 className="text-title">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lg leading-relaxed text-ink/80">
                  {paragraph}
                </p>
              ))}
              {section.points && (
                <ul className="mt-6">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-4 border-t border-line py-4 text-ink/85 last:border-b">
                      <span aria-hidden className="mt-2 size-2 shrink-0 bg-clay" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {section.closing?.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-lg leading-relaxed text-ink/80">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section id={anchor(TAKEAWAYS)} className="on-dark mt-14 rounded-2xl bg-forest-deep p-7 text-white sm:p-10">
            <h2 className="text-title">{TAKEAWAYS}</h2>
            <ol className="mt-6">
              {insight.takeaways.map((takeaway, i) => (
                <li key={takeaway} className="flex gap-5 border-t border-white/15 py-4">
                  <span aria-hidden className="font-serif text-xl text-sage">
                    0{i + 1}
                  </span>
                  <span className="text-lg">{takeaway}</span>
                </li>
              ))}
            </ol>
            {insight.link && (
              <div className="mt-6">
                {/* May wrap on very narrow screens. */}
                <ButtonLink href={insight.link.href} variant="paper" className="h-auto min-h-11 max-w-full py-2.5 text-center whitespace-normal">
                  {insight.link.label}
                </ButtonLink>
              </div>
            )}
          </section>

          <div className="mt-14 border-t border-line pt-8">
            <p className="eyebrow text-muted-foreground">Related services</p>
            <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
              {insight.services.map((slug) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="link-underline text-lg">
                    {getService(slug)!.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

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
