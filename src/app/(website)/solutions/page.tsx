import type { Metadata } from "next";

import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { KindBadge, SolutionCard } from "@/components/solutions/solution-card";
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
    "TryGone's own product work, plus solution showcases illustrating how we approach healthcare, enterprise, fintech, platform, AI and cloud problems.",
  path: "/solutions",
  keywords: pageKeywords.solutions,
});

export default function SolutionsPage() {
  const products = solutions.filter((s) => s.kind === "product");
  const showcases = solutions.filter((s) => s.kind === "showcase");

  return (
    <>
      <JsonLd data={itemListJsonLd("TryGone solutions", solutions.map((solution) => ({ name: solution.title, path: `/solutions/${solution.slug}` })))} />
      <PageHero
        trail={[{ name: "Solutions", path: "/solutions" }]}
        title="Proven Solutions. Real-World Impact."
        intro="Explore how thoughtful engineering and emerging technologies can solve complex problems, improve operations, and create better digital experiences."
        image={photos.circuitTraces}
      />

      <section aria-label="Our work" className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Our work" title="Built by TryGone." description="Work we can point to and you can try." />
          {/* Real work gets a full-width feature each. */}
          <ul className="mt-12 space-y-6">
            {products.map((solution) => (
              <li key={solution.slug} className="grid overflow-hidden rounded-xl border border-line bg-paper lg:grid-cols-12">
                <SolutionVisual solution={solution} sizes="(min-width: 1024px) 55vw, 100vw" className="self-center lg:col-span-7" />
                <div className="flex flex-col items-start justify-center p-7 md:p-10 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <KindBadge kind={solution.kind} />
                    <span className="eyebrow text-muted-foreground">{solution.category}</span>
                  </div>
                  <h3 className="mt-5 text-title">{solution.title}</h3>
                  <p className="mt-4 text-muted-foreground">{solution.summary}</p>
                  <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                    {solution.technologies?.map((technology) => (
                      <li key={technology} className="rounded-full border border-line px-3 py-1 text-xs text-muted-foreground">
                        {technology}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ButtonLink href={`/solutions/${solution.slug}`}>View details</ButtonLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Solution showcases" className="section-y border-t border-line bg-offwhite">
        <div className="container-page">
          <SectionHeading
            eyebrow="Solution showcases"
            title="How we would approach it."
            description="These illustrate our engineering thinking for common problems. They are not client projects and carry no claimed results."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {showcases.map((solution) => (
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
