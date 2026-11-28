import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { serviceKeywords } from "@/config/seo";
import { getCategory, getService, services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";
import { serviceJsonLd } from "@/lib/structured-data";

// Every valid slug is prerendered and the proxy rejects the rest, so these pages
// don't need a loading shell during navigation.
export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: serviceKeywords[service.slug],
    image: service.image,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const category = getCategory(service.category);
  const related = service.related.map((slug) => getService(slug)!);
  const examples = solutions.filter((solution) => solution.services.includes(service.slug)).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <PageHero
        trail={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        title={service.headline}
        intro={service.summary}
        image={service.image}
      >
        <ButtonLink href={`/contact?service=${service.slug}`} variant="paper" size="lg">
          Discuss Your Project
        </ButtonLink>
        <ButtonLink href="#capabilities" variant="outline-light" size="lg" arrow={false}>
          See capabilities
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="overview-title" className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay-ink">{category.name}</p>
            <h2 id="overview-title" className="mt-4 text-headline">
              {service.name}
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            <p className="font-serif text-title text-forest-deep">{service.overview[0]}</p>
            {service.overview.slice(1).map((paragraph) => (
              <p key={paragraph} className="text-lede text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="capabilities" aria-label="Capabilities" className="section-y border-y border-line bg-offwhite">
        <div className="container-page">
          <SectionHeading eyebrow="Capabilities" title="What we can help with." />
          <ul className="mt-14 grid gap-x-10 md:grid-cols-2">
            {service.capabilities.map((capability, i) => (
              <li
                key={capability.id}
                id={capability.id}
                className="group flex gap-6 border-t border-line py-8 transition-colors target:border-clay target:bg-clay-soft/50 hover:border-forest"
              >
                <span aria-hidden className="w-9 shrink-0 font-serif text-2xl text-clay-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl">{capability.name}</h3>
                  <p className="mt-2 text-muted-foreground">{capability.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="How we work" className="on-dark section-y bg-forest-deep text-white">
        <div className="container-page">
          <SectionHeading tone="dark" eyebrow="How we work" title="A clear path from question to result." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {service.approach.map((step, i) => (
              <li key={step.title} className="reveal bg-forest-deep p-8">
                <p aria-hidden className="font-serif text-4xl text-sage">
                  0{i + 1}
                </p>
                <h3 className="mt-8 text-2xl">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-white/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="fit-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <h2 id="fit-title" className="text-headline lg:col-span-5">
            Where this fits.
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul>
              {service.useCases.map((useCase) => (
                <li key={useCase} className="flex items-center gap-4 border-b border-line py-5 font-serif text-2xl text-forest-deep first:border-t">
                  <span aria-hidden className="size-2 shrink-0 bg-clay" />
                  {useCase}
                </li>
              ))}
            </ul>
            {examples.length > 0 && (
              <div className="mt-10">
                <h3 className="eyebrow font-sans text-muted-foreground">Related solutions</h3>
                <ul className="mt-4 space-y-2">
                  {examples.map((solution) => (
                    <li key={solution.slug}>
                      <Link href={`/solutions/${solution.slug}`} className="link-underline text-lg">
                        {solution.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="related-title" className="border-t border-line bg-paper py-20">
        <div className="container-page">
          <h2 id="related-title" className="text-title">
            Related services
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`} className="group flex h-full flex-col rounded-xl border border-line p-7 transition-colors hover:border-forest hover:bg-sage-soft/50">
                    <span className="flex items-center justify-between text-forest">
                      <Icon aria-hidden strokeWidth={1.4} className="size-8" />
                      <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                    <span className="mt-8 font-serif text-2xl">{item.shortName}</span>
                    <span className="mt-2 text-[0.9375rem] text-muted-foreground">{item.summary}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ContactCta
        title={`Talk to us about ${service.shortName}.`}
        description="Share your goals and constraints, and we'll discuss a suitable approach."
        service={service.slug}
      />
    </>
  );
}
