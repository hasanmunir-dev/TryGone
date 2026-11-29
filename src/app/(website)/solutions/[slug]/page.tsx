import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/shared/article-layout";
import { ContactCta } from "@/components/shared/contact-cta";
import { PageHero } from "@/components/shared/page-hero";
import { SolutionCard } from "@/components/solutions/solution-card";
import { pageKeywords } from "@/config/seo";
import { getSolution, solutions } from "@/data/solutions";
import { readingMinutes } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";

// Every valid slug is prerendered and the proxy rejects the rest, so these pages
// don't need a loading shell during navigation.
export const instant = false;

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  if (!solution) return {};
  return pageMetadata({
    title: solution.title,
    description: solution.summary,
    path: `/solutions/${solution.slug}`,
    keywords: [solution.category, solution.title, ...pageKeywords.solutions],
    image: solution.image,
  });
}

/** Solution article, followed by what the build includes. */
export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();

  // Prefer entries sharing a service, then fill with the rest.
  const others = solutions
    .filter((other) => other.slug !== solution.slug)
    .map((other) => ({ other, shared: other.services.filter((s) => solution.services.includes(s)).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3);

  return (
    <>
      <PageHero
        trail={[
          { name: "Solutions", path: "/solutions" },
          { name: solution.title, path: `/solutions/${solution.slug}` },
        ]}
        title={solution.title}
        intro={solution.summary}
      >
        <span className="eyebrow rounded-full bg-paper px-3 py-1.5 text-forest-deep">{solution.category}</span>
        <p className="text-sm text-white/70">{readingMinutes(solution)} min read</p>
      </PageHero>

      <ArticleLayout article={solution} image={solution.image} services={solution.services} sources={solution.sources} />

      <section aria-labelledby="build-title" className="on-dark section-y bg-forest-deep text-white">
        <div className="container-page">
          <h2 id="build-title" className="text-headline">
            What we build
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-white/15 md:grid-cols-3">
            {solution.capabilities.map((part) => (
              <li key={part.title} className="bg-forest-deep p-8">
                <h3 className="text-2xl">{part.title}</h3>
                <p className="mt-3 text-white/70">{part.description}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <h3 className="eyebrow font-sans text-sage">Typical technology stack</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {solution.technologies.map((technology) => (
                <li key={technology} className="rounded-full border border-white/30 px-4 py-2 text-sm">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="section-y">
        <div className="container-page">
          <h2 id="more-title" className="text-headline">
            More solutions
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {others.map(({ other }) => (
              <li key={other.slug}>
                <SolutionCard solution={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta service={solution.services[0]} />
    </>
  );
}
