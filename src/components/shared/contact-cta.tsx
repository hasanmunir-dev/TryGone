import { ButtonLink } from "@/components/ui/button-link";

/**
 * Closing call to action for inner pages. It sits directly on the dark green
 * footer, so it stays light and in the same green family. The violet accent is
 * reserved for the home page.
 */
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
    <section className="relative isolate overflow-hidden border-t border-forest/15 bg-sage-soft text-forest-deep">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_left,black,transparent_75%)]" />
      <div className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <div className="reveal lg:col-span-8">
          <span aria-hidden className="block h-px w-12 bg-clay" />
          <h2 className="mt-6 text-headline">{title}</h2>
          <p className="mt-5 max-w-2xl text-lede text-ink/75">{description}</p>
        </div>
        <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
          <ButtonLink href={service ? `/contact?service=${service}` : "/contact"} size="lg">
            Start a conversation
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
