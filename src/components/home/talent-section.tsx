import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/images";
import { talentFeatures, talentPhilosophy } from "@/data/talent";

const cardTones = [
  "bg-forest text-paper",
  "bg-paper text-ink",
  "bg-paper text-ink",
  "bg-clay-soft text-ink",
];

export function TalentSection() {
  return (
    <section aria-labelledby="talent-title" className="section-y bg-ivory">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-clay-ink">
              <span aria-hidden className="h-px w-8 bg-current" />
              Talent, careers &amp; opportunities
            </p>
            <h2 id="talent-title" className="reveal mt-5 text-headline text-ink">
              Growing Tomorrow&rsquo;s <em className="text-forest">Technology Talent.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lede text-muted-foreground">
              At TryGone, we believe innovation grows when people grow. Through practical internships, hands-on workshops,
              mentorship, and professional opportunities, we help emerging talent develop the skills and experience to move
              forward.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={siteConfig.talentUrl} size="lg">
                Explore Talent Platform
              </ButtonLink>
              <ButtonLink href={siteConfig.talentUrl} variant="outline" size="lg">
                View Opportunities
              </ButtonLink>
            </div>
          </div>

          <div className="relative pb-16 lg:col-span-6 lg:pl-8">
            <div className="relative ml-auto aspect-[4/3] w-[88%] overflow-hidden rounded-xl bg-sage-soft">
              <Image src={photos.pairProgramming.src} alt={photos.pairProgramming.alt} fill sizes="(min-width: 1024px) 44vw, 88vw" className="reveal-image object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 aspect-[4/3] w-[48%] overflow-hidden rounded-xl border-[6px] border-ivory bg-sage-soft">
              <Image src={photos.workshop.src} alt={photos.workshop.alt} fill sizes="(min-width: 1024px) 24vw, 48vw" className="object-cover" />
            </div>
            <p aria-hidden className="absolute right-2 bottom-3 -rotate-3 font-hand text-2xl text-clay-ink max-sm:text-xl">
              learn it, then show it
            </p>
          </div>
        </div>

        {/* The talent platform's central philosophy. */}
        <ol aria-label="Learn, build, prove, grow" className="mt-20 grid grid-cols-2 border-y border-line md:grid-cols-4">
          {talentPhilosophy.map((word, i) => (
            <li key={word} className="reveal flex items-baseline justify-center gap-3 border-line py-7 not-last:md:border-r max-md:odd:border-r max-md:[&:nth-child(-n+2)]:border-b">
              <span aria-hidden className="text-sm text-clay-ink">
                0{i + 1}
              </span>
              <span className="font-serif text-[clamp(2rem,4.4vw,3.75rem)] leading-none text-forest-deep">{word}</span>
            </li>
          ))}
        </ol>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {talentFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <li
                key={feature.title}
                className={`reveal flex min-h-72 flex-col rounded-xl border border-line p-7 transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transition-none ${cardTones[i]}`}
              >
                <Icon aria-hidden strokeWidth={1.4} className="size-9" />
                <h3 className="mt-auto pt-10 text-2xl leading-tight">{feature.title}</h3>
                <p className="mt-3 text-[0.9375rem] opacity-85">{feature.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
