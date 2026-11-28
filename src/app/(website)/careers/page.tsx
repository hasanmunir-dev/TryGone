import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/images";
import { talentFeatures, talentJourney, talentOfferings, talentPhilosophy } from "@/data/talent";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Internships, team roles, workshops, mentorship, certifications and skill evaluations at TryGone. Explore opportunities on the TryGone talent platform.",
  path: "/careers",
  keywords: pageKeywords.careers,
});

const images = [photos.pairProgramming, photos.workshop, photos.mentoring, photos.studyGroup];

export default function CareersPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Careers", path: "/careers" }]}
        title={
          <>
            Growing Tomorrow&rsquo;s <em className="text-sage">Technology Talent.</em>
          </>
        }
        intro="Through practical internships, hands-on workshops, mentorship, and professional opportunities, we help emerging talent develop the skills and experience to move forward."
        image={photos.studyGroup}
      >
        <ButtonLink href={siteConfig.talentUrl} variant="paper" size="lg">
          Explore Opportunities
        </ButtonLink>
      </PageHero>

      <section aria-label="Ways to take part" className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow={talentPhilosophy.join(" · ")}
            title="Practical ways to take part."
            description="For students, graduates and emerging professionals who want real work to learn from and something to show for it."
          />
          <ul className="mt-14 space-y-6 lg:mt-20">
            {talentFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title} className="reveal grid overflow-hidden rounded-xl border border-line bg-paper md:grid-cols-2">
                  <div className={`relative aspect-[16/10] bg-sage-soft md:aspect-auto md:min-h-80 ${i % 2 ? "md:order-2" : ""}`}>
                    <Image src={images[i].src} alt={images[i].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <Icon aria-hidden strokeWidth={1.4} className="size-9 text-clay" />
                    <h3 className="mt-6 text-title">{feature.title}</h3>
                    <p className="mt-4 text-lede text-muted-foreground">{feature.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-label="What the platform offers" className="on-dark section-y bg-forest-deep text-white">
        <div className="container-page">
          <SectionHeading tone="dark" eyebrow="On the platform" title="Six ways in." />
          <dl className="mt-12 grid gap-x-10 md:grid-cols-2">
            {talentOfferings.map((offering) => (
              <div key={offering.name} className="border-t border-white/20 py-7">
                <dt className="font-serif text-3xl">{offering.name}</dt>
                <dd className="mt-3 text-white/70">{offering.description}</dd>
              </div>
            ))}
          </dl>
          <ol aria-label="The journey" className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 font-serif text-2xl text-sage">
            {talentJourney.map((step, i) => (
              <li key={step} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden className="h-px w-8 bg-white/30" />}
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="start-title" className="section-y bg-sage-soft">
        <div className="container-page text-center">
          <h2 id="start-title" className="mx-auto max-w-3xl text-headline">
            See what&rsquo;s open and take the next step.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lede text-muted-foreground">
            Current listings, workshop dates and applications live on the TryGone talent platform.
          </p>
          <div className="mt-9">
            <ButtonLink href={siteConfig.talentUrl} size="lg">
              Explore Opportunities
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
