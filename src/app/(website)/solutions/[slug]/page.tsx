import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactCta } from "@/components/shared/contact-cta";
import { PageHero } from "@/components/shared/page-hero";
import { KindBadge, SolutionCard } from "@/components/solutions/solution-card";
import { SolutionVisual } from "@/components/solutions/solution-visual";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { getService } from "@/data/services";
import { getSolution, solutions } from "@/data/solutions";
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
    image: solution.visual.type === "image" ? solution.visual.image : undefined,
  });
}

/** Reusable case study template: problem, approach, solution and (verified) technologies. */
export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();

  const showcase = solution.kind === "showcase";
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
        <KindBadge kind={solution.kind} />
        <span className="eyebrow text-white/70">{solution.category}</span>
      </PageHero>

      <div className="bg-linear-to-b from-night from-50% to-ivory to-50%">
        <figure className="container-page">
          <SolutionVisual solution={solution} sizes="(min-width: 1024px) 80vw, 100vw" preload className="mx-auto max-w-5xl rounded-xl border border-white/10 shadow-2xl" />
          <figcaption className="mx-auto mt-3 max-w-5xl text-sm text-muted-foreground">
            {showcase ? "Illustrative diagram, not a screenshot of a delivered system." : "The public home page of the platform."}
          </figcaption>
        </figure>
      </div>

      {showcase && (
        <p className="container-page mt-10">
          <span className="block rounded-(--radius) border border-forest/25 bg-sage-soft/60 p-5 text-forest-deep">
            This is a <strong className="font-semibold">Solution Showcase</strong>. It describes how TryGone would engineer
            this kind of system; it is not a completed client project.
          </span>
        </p>
      )}

      <section aria-labelledby="problem-title" className="section-y">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <h2 id="problem-title" className="text-headline lg:col-span-4">
            The problem
          </h2>
          <p className="font-serif text-title text-forest-deep lg:col-span-7 lg:col-start-6">{solution.problem}</p>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="border-t border-line bg-offwhite py-20 md:py-28">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <h2 id="approach-title" className="text-headline lg:col-span-4">
            {showcase ? "How we would approach it" : "The approach"}
          </h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {solution.approach.map((step, i) => (
              <li key={step} className="flex gap-6 border-t border-line py-6 last:border-b">
                <span aria-hidden className="font-serif text-3xl text-clay-ink">
                  0{i + 1}
                </span>
                <p className="pt-1 text-lede">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="solution-title" className="on-dark section-y bg-forest-deep text-white">
        <div className="container-page">
          <h2 id="solution-title" className="text-headline">
            {showcase ? "What the solution would include" : "The solution"}
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-white/15 md:grid-cols-3">
            {solution.solution.map((part) => (
              <li key={part.title} className="bg-forest-deep p-8">
                <h3 className="text-2xl">{part.title}</h3>
                <p className="mt-3 text-white/70">{part.description}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {solution.technologies && (
              <div>
                <h3 className="eyebrow font-sans text-sage">Technologies used</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {solution.technologies.map((technology) => (
                    <li key={technology} className="rounded-full border border-white/30 px-4 py-2 text-sm">
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3 className="eyebrow font-sans text-sage">{showcase ? "Capabilities involved" : "Related services"}</h3>
              <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                {solution.services.map((slug) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="link-underline text-lg">
                      {getService(slug)!.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {solution.externalUrl && (
            <div className="mt-12">
              <ButtonLink href={solution.externalUrl} variant="paper" size="lg">
                Visit the platform
              </ButtonLink>
            </div>
          )}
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
