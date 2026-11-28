import { ButtonLink } from "@/components/ui/button-link";
import { principles } from "@/data/company";

export function AboutSection() {
  return (
    <section aria-labelledby="culture-title" className="section-y border-t border-line bg-paper">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-clay-ink">About TryGone</p>
          <h2 id="culture-title" className="reveal mt-5 text-headline text-ink">
            Built on Curiosity. <em className="text-forest">Driven by Engineering.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lede text-muted-foreground">
            We are a team focused on creating meaningful technology experiences, solving challenging problems, and
            continuously improving how digital solutions are built.
          </p>
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <li key={principle.title} className="reveal border-t-2 border-forest/20 pt-5 transition-colors hover:border-clay">
                <Icon aria-hidden strokeWidth={1.5} className="size-6 text-forest" />
                <h3 className="mt-4 text-xl text-ink">{principle.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">{principle.description}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href="/about" variant="outline">
            More about us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
