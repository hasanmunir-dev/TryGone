import type { Metadata } from "next";
import Image from "next/image";

import { ContactCta } from "@/components/shared/contact-cta";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { pageKeywords } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { deliveryApproach, principles } from "@/data/company";
import { photos } from "@/data/images";
import { talentOfferings, talentPhilosophy } from "@/data/talent";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "How TryGone thinks about engineering: our philosophy, culture, delivery approach and the talent ecosystem that keeps us learning.",
  path: "/about",
  keywords: pageKeywords.about,
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "About Us", path: "/about" }]}
        title={
          <>
            Built on Curiosity. <em className="text-sage">Driven by Engineering.</em>
          </>
        }
        intro="We are a team focused on creating meaningful technology experiences, solving challenging problems, and continuously improving how digital solutions are built."
        image={photos.planning}
      />

      <section aria-labelledby="who-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <h2 id="who-title" className="reveal text-headline lg:col-span-5">
            Engineering, innovation and problem-solving in one place.
          </h2>
          <div className="space-y-6 text-lede text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p className="text-ink">
              TryGone is a technology and software engineering company. We help businesses build what comes next.
            </p>
            <p>
              Our work spans custom software, artificial intelligence and machine learning, cybersecurity, cloud, DevOps,
              networking, connected systems and quality assurance. Those disciplines meet in real projects, so we treat them as
              one craft rather than separate silos.
            </p>
            <p>We are a {siteConfig.location.toLowerCase()}, and we put clear, written communication at the centre of how we work.</p>
          </div>
        </div>
      </section>

      <section aria-label="Philosophy and culture" className="section-y bg-sage-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow="Philosophy & engineering culture"
            title="Technology is only the beginning."
            description="Tools change quickly. The habits that make work dependable change slowly, and those are the ones we invest in."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-2 lg:grid-cols-6">
            {principles.map((principle, i) => {
              const Icon = principle.icon;
              return (
                // Two wide cells above three narrower ones.
                <li key={principle.title} className={`reveal bg-paper p-8 md:p-10 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                  <Icon aria-hidden strokeWidth={1.4} className="size-8 text-clay" />
                  <h3 className="mt-8 text-title text-forest-deep">{principle.title}</h3>
                  <p className="mt-3 text-muted-foreground">{principle.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="approach" aria-label="Our approach" className="on-dark section-y bg-night text-white">
        <div className="container-page">
          <SectionHeading
            tone="dark"
            eyebrow="Our approach"
            title="From the first conversation to what comes after launch."
            description="The shape flexes with the project. The intent stays the same: shared understanding, visible progress and no surprises."
          />
          <ol className="mt-14 grid gap-x-6 md:grid-cols-5">
            {deliveryApproach.map((step, i) => (
              <li key={step.title} className="reveal relative border-l border-white/20 pb-10 pl-6 md:border-t md:border-l-0 md:pt-8 md:pb-0 md:pl-0">
                <span aria-hidden className="absolute top-0 -left-[5px] size-2.5 bg-clay md:-top-[5px] md:left-0" />
                <p aria-hidden className="font-serif text-4xl text-sage">
                  0{i + 1}
                </p>
                <h3 className="mt-3 text-2xl">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-white/65">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="ecosystem-title" className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sage-soft">
            <Image src={photos.mentoring.src} alt={photos.mentoring.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="reveal-image object-cover" />
          </div>
          <div>
            <p className="eyebrow text-clay-ink">{talentPhilosophy.join(" · ")}</p>
            <h2 id="ecosystem-title" className="mt-4 text-headline">
              A talent ecosystem alongside the engineering.
            </h2>
            <p className="mt-6 text-lede text-muted-foreground">
              Our talent platform gives students, graduates and emerging professionals practical ways to learn and show what
              they can do.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {talentOfferings.map((offering) => (
                <li key={offering.name} className="rounded-full border border-forest/30 px-4 py-2 text-sm text-forest-deep">
                  {offering.name}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={siteConfig.talentUrl} size="lg">
                Explore Talent Platform
              </ButtonLink>
              <ButtonLink href="/careers" variant="outline" size="lg">
                Careers at TryGone
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
