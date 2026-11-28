import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { solutionPillars } from "@/data/company";
import { photos } from "@/data/images";

export function AiInnovation() {
  return (
    <section aria-labelledby="custom-title" className="section-y bg-sage-soft">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-80 overflow-hidden rounded-xl bg-forest-deep lg:min-h-[44rem]">
            <Image src={photos.sketches.src} alt={photos.sketches.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="reveal-image object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/20 to-transparent" />
            <p className="absolute right-6 bottom-6 left-6 font-serif text-title text-white">
              Built to fit your business, <em className="text-sage">not the other way around.</em>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:py-4">
          <p className="eyebrow flex items-center gap-3 text-clay-deep">
            <span aria-hidden className="h-px w-8 bg-current" />
            AI-native &amp; custom solutions
          </p>
          <h2 id="custom-title" className="reveal mt-5 text-headline text-ink">
            Build Custom, Intelligent Solutions That Deliver Real Business Value.
          </h2>
          <p className="mt-6 max-w-2xl text-lede text-muted-foreground">
            Every business has unique challenges. We combine custom software engineering, artificial intelligence, automation,
            and modern infrastructure to develop solutions that fit your business, not the other way around.
          </p>

          <ol className="mt-12">
            {solutionPillars.map((pillar, i) => (
              <li key={pillar.title} className="reveal group relative flex gap-6 pb-10 last:pb-0">
                {/* Connector joining the three stages. */}
                {i < solutionPillars.length - 1 && <span aria-hidden className="absolute top-14 bottom-1 left-[1.4375rem] w-px bg-forest/30" />}
                <span
                  aria-hidden
                  className="flex size-12 shrink-0 items-center justify-center rounded-(--radius) border border-forest/40 bg-paper font-serif text-xl text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-paper"
                >
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="text-title text-forest-deep">{pillar.title}</h3>
                  <p className="mt-2 max-w-lg text-ink/75">{pillar.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-11">
            <ButtonLink href="/contact?service=artificial-intelligence" size="lg">
              Discuss Your Idea
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
