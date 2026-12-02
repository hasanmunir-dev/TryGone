import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { photos } from "@/data/images";

const disciplines = [
  { name: "Engineering", tone: "bg-forest text-paper" },
  { name: "Innovation", tone: "bg-clay-soft text-clay-deep" },
  { name: "Problem-solving", tone: "bg-sage text-forest-deep" },
];

export function Introduction() {
  return (
    <section aria-labelledby="intro-title" className="section-y">
      <div className="container-page">
        <p className="eyebrow flex items-center gap-3 text-clay-ink">
          <span aria-hidden className="h-px w-8 bg-current" />
          Who we are
        </p>
        <h2 id="intro-title" className="reveal mt-6 max-w-[13ch] text-display text-ink">
          Technology Is Only the <em className="text-forest">Beginning.</em>
        </h2>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <figure className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sage-soft">
              <Image src={photos.developers.src} alt={photos.developers.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="reveal-image object-cover" />
            </div>
            {/* Tile stack drawn from the TryGone mark, overlapping the photograph. */}
            <div className="absolute -bottom-8 left-4 right-4 flex overflow-hidden rounded-xl shadow-xl sm:right-auto sm:left-8">
              {disciplines.map((item) => (
                <span key={item.name} className={`flex flex-1 items-center justify-center px-2 py-4 text-center text-sm font-medium whitespace-nowrap sm:flex-none sm:px-6 sm:py-5 sm:text-base ${item.tone}`}>
                  {item.name}
                </span>
              ))}
            </div>
          </figure>

          <div className="reveal reveal-2 flex flex-col justify-center lg:col-span-4 lg:col-start-9">
            <p className="font-serif text-title text-forest-deep">
              At TryGone, we bring engineering, innovation, and problem-solving together to help businesses build what comes next.
            </p>
            <p className="mt-6 text-lede text-muted-foreground">
              We work across software, artificial intelligence, cybersecurity, infrastructure, and emerging technologies to
              transform complex challenges into practical digital solutions.
            </p>
            <div className="mt-9">
              <ButtonLink href="/about" variant="outline" size="lg">
                About TryGone
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
