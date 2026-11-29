import type { Metadata } from "next";

import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { SolutionCard } from "@/components/solutions/solution-card";
import { SolutionVisual } from "@/components/solutions/solution-visual";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { photos } from "@/data/images";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";
import { itemListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description:
    "How TryGone designs and builds healthcare, booking, AI assistant, real-time communication, payment, automation and cloud delivery systems.",
  path: "/solutions",
  keywords: pageKeywords.solutions,
});

export default function SolutionsPage() {
  const [featured, ...rest] = solutions;

  return (
    <>
      <JsonLd data={itemListJsonLd("TryGone solutions", solutions.map((solution) => ({ name: solution.title, path: `/solutions/${solution.slug}` })))} />
      <PageHero
        trail={[{ name: "Solutions", path: "/solutions" }]}
        title="Practical Solutions. Real Business Problems."
        intro="Explore how thoughtful engineering and emerging technologies can solve complex problems, improve operations, and create better digital experiences."
        image={photos.circuitTraces}
      />

      <section aria-label="All solutions" className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="What we build" title="Systems we design and engineer." description="Each article covers the problem, the design decisions, the risks and how to measure the result." />
          {/* The first entry gets a full-width feature. */}
          <article className="mt-12 grid overflow-hidden rounded-xl border border-line bg-paper lg:grid-cols-12">
            <SolutionVisual solution={featured} sizes="(min-width: 1024px) 55vw, 100vw" className="lg:col-span-7 lg:aspect-auto lg:min-h-96" />
            <div className="flex flex-col items-start justify-center p-7 md:p-10 lg:col-span-5">
              <span className="eyebrow text-muted-foreground">{featured.category}</span>
              <h3 className="mt-5 text-title">{featured.title}</h3>
              <p className="mt-4 text-muted-foreground">{featured.summary}</p>
              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                {featured.technologies.map((technology) => (
                  <li key={technology} className="rounded-full border border-line px-3 py-1 text-xs text-muted-foreground">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href={`/solutions/${featured.slug}`}>Read the article</ButtonLink>
              </div>
            </div>
          </article>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((solution) => (
              <li key={solution.slug} className="reveal">
                <SolutionCard solution={solution} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta title="Have a problem like one of these?" description="Tell us how it looks in your organisation. The details are where good solutions start." />
    </>
  );
}
