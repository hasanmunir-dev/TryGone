import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { ContactCta } from "@/components/shared/contact-cta";
import { PageHero } from "@/components/shared/page-hero";
import { pageKeywords } from "@/config/seo";
import { industries } from "@/data/industries";
import { photos } from "@/data/images";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "How TryGone's software, AI, security, cloud and connected-technology capabilities apply to healthcare, finance, education, retail, logistics and more.",
  path: "/industries",
  keywords: pageKeywords.industries,
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Industries", path: "/industries" }]}
        title="Industries We Serve"
        intro="Every sector brings its own constraints. Here is how our capabilities can respond to the challenges that commonly shape each one."
        image={photos.earth}
      />

      <nav aria-label="Jump to an industry" className="border-b border-line bg-paper">
        <ul className="container-page flex flex-wrap gap-2 py-6">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <a href={`#${industry.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-forest hover:bg-forest hover:text-paper">
                {industry.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {industries.map((industry, i) => {
        const Icon = industry.icon;
        return (
          <section key={industry.slug} id={industry.slug} aria-labelledby={`${industry.slug}-title`} className={cn("border-b border-line py-20 md:py-24", i % 2 === 1 && "bg-offwhite")}>
            <div className="container-page grid gap-12 lg:grid-cols-12">
              <header className="reveal lg:col-span-4">
                <span aria-hidden className="inline-flex size-16 items-center justify-center rounded-xl bg-forest text-paper">
                  <Icon strokeWidth={1.4} className="size-8" />
                </span>
                <h2 id={`${industry.slug}-title`} className="mt-7 text-headline">
                  {industry.name}
                </h2>
                <p className="mt-4 max-w-sm text-lede text-muted-foreground">{industry.summary}</p>
              </header>

              <div className="grid gap-10 md:grid-cols-2 lg:col-span-7 lg:col-start-6">
                <div>
                  <h3 className="eyebrow font-sans text-clay-ink">Common challenges</h3>
                  <ul className="mt-4">
                    {industry.challenges.map((challenge) => (
                      <li key={challenge} className="border-t border-line py-4 font-serif text-xl leading-snug">
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow font-sans text-clay-ink">Relevant capabilities</h3>
                  <ul className="mt-4">
                    {industry.capabilities.map((capability) => (
                      <li key={capability} className="flex items-center gap-3 border-t border-line py-4 text-muted-foreground">
                        <span aria-hidden className="size-1.5 shrink-0 bg-forest" />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
                <ul aria-label={`Services relevant to ${industry.name}`} className="flex flex-wrap gap-3 md:col-span-2">
                  {industry.services.map((slug) => {
                    const service = getService(slug)!;
                    return (
                      <li key={slug}>
                        <Link href={`/services/${slug}`} className="group inline-flex min-h-11 items-center gap-2 rounded-(--radius) bg-sage-soft px-4 text-sm font-medium text-forest-deep transition-colors hover:bg-forest hover:text-paper">
                          {service.shortName}
                          <ArrowUpRight aria-hidden className="size-4" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <ContactCta title="Working in a different field?" description="Constraints matter more than labels. Tell us about yours and we'll talk through how we could help." />
    </>
  );
}
