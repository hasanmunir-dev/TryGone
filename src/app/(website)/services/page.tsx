import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { ContactCta } from "@/components/shared/contact-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { photos } from "@/data/images";
import { serviceCategories, services, servicesInCategory } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { itemListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software, AI and machine learning, cybersecurity and SOC, cloud, DevOps, networking, IoT and software quality assurance.",
  path: "/services",
  keywords: pageKeywords.services,
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd("TryGone services", services.map((service) => ({ name: service.name, path: `/services/${service.slug}` })))} />
      <PageHero
        trail={[{ name: "Services", path: "/services" }]}
        title="Technology Expertise. Built Around Your Ambition."
        intro="From building digital products to securing and scaling enterprise infrastructure, our multidisciplinary teams help businesses move from ideas to execution."
        image={photos.heroCode}
      >
        <ButtonLink href="/contact" variant="paper" size="lg">
          Discuss Your Project
        </ButtonLink>
      </PageHero>

      <nav aria-label="Service categories" className="sticky top-(--header-h) z-30 border-b border-line bg-ivory/95 backdrop-blur-md">
        <ul className="container-page flex gap-7 overflow-x-auto [scrollbar-width:none]">
          {serviceCategories.map((category) => (
            <li key={category.id} className="shrink-0">
              <a href={`#${category.id}`} className="link-underline inline-block py-4 text-sm font-medium">
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {serviceCategories.map((category, categoryIndex) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-title`}
          className={cn("scroll-mt-[calc(var(--header-h)+3rem)] border-b border-line py-20 md:py-28", categoryIndex % 2 === 1 && "bg-paper")}
        >
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <header className="lg:col-span-4">
              <p aria-hidden className="font-serif text-5xl text-clay">
                0{categoryIndex + 1}
              </p>
              <h2 id={`${category.id}-title`} className="mt-3 text-headline">
                {category.name}
              </h2>
              <p className="mt-5 max-w-sm text-muted-foreground">{category.summary}</p>
            </header>

            <ul className="space-y-6 lg:col-span-8">
              {servicesInCategory(category.id).map((service, i) => {
                const Icon = service.icon;
                // The lead service in each category gets the photograph.
                const lead = i === 0;
                return (
                  <li key={service.slug} className="reveal">
                    <article className="group relative overflow-hidden rounded-xl border border-line bg-offwhite transition-colors hover:border-forest/50">
                      {lead && (
                        <div className="relative aspect-[16/7] overflow-hidden bg-forest-deep">
                          <Image
                            src={service.image.src}
                            alt={service.image.alt}
                            fill
                            sizes="(min-width: 1024px) 60vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                          />
                        </div>
                      )}
                      <div className="flex flex-col gap-5 p-7 sm:flex-row md:p-9">
                        <span aria-hidden className="inline-flex size-12 shrink-0 items-center justify-center rounded-(--radius) bg-forest text-paper">
                          <Icon className="size-6" />
                        </span>
                        <div className="flex-1">
                          <h3 className="text-title">
                            <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
                              {service.name}
                            </Link>
                          </h3>
                          <p className="mt-3 max-w-xl text-muted-foreground">{service.summary}</p>
                          <ul aria-label="Capabilities" className="mt-5 flex flex-wrap gap-2">
                            {service.capabilities.map((capability) => (
                              <li key={capability.id} className="rounded-full border border-line bg-paper px-3 py-1 text-xs text-muted-foreground">
                                {capability.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <ArrowUpRight aria-hidden className="size-6 shrink-0 text-forest transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 max-sm:hidden" />
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <ContactCta title="Not sure where to start?" description="Describe the challenge in your own words. We'll help you work out which capabilities it actually needs." />
    </>
  );
}
