import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <PageHero
        trail={[{ name: "Page not found", path: "/404" }]}
        title="That page isn't here."
        intro="The address may have changed, or the page may not exist yet."
        className="flex min-h-[70svh] items-end"
      >
        <ButtonLink href="/" variant="paper" size="lg">
          Back to home
        </ButtonLink>
        <ButtonLink href="/services" variant="outline-light" size="lg">
          Browse services
        </ButtonLink>
      </PageHero>
    </SiteShell>
  );
}
