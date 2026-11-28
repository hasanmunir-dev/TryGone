import { ButtonLink } from "@/components/ui/button-link";

/** Closing call to action for inner pages. */
export function ContactCta({
  title = "Let's Talk.",
  description = "Have a challenge to solve, an idea to explore, or a product to build? Let's start a conversation.",
  service,
}: {
  title?: string;
  description?: string;
  /** Preselects this service on the contact form. */
  service?: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-violet text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_left,black,transparent_75%)]" />
      <div aria-hidden className="absolute -right-24 -bottom-56 -z-10 size-[34rem] rounded-full bg-violet-soft/30 blur-[110px]" />
      <div className="container-page section-y grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="reveal lg:col-span-8">
          <h2 className="text-display">{title}</h2>
          <p className="mt-6 max-w-2xl text-lede text-white/85">{description}</p>
        </div>
        <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
          <ButtonLink href={service ? `/contact?service=${service}` : "/contact"} variant="light" size="lg">
            Start a conversation
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
