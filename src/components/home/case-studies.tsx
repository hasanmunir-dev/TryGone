import { SectionHeading } from "@/components/shared/section-heading";
import { SolutionsCarousel } from "@/components/solutions/solutions-carousel";
import { ButtonLink } from "@/components/ui/button-link";

export function CaseStudies() {
  return (
    <section aria-label="Solutions" className="on-dark section-y overflow-hidden bg-night text-white">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow="Solutions"
          title="Practical Solutions. Real Business Problems."
          description="Explore how thoughtful engineering and emerging technologies can solve complex problems, improve operations, and create better digital experiences."
        />
      </div>
      <div className="mt-12">
        <SolutionsCarousel />
      </div>
      <div className="container-page mt-10">
        <ButtonLink href="/solutions" variant="outline-light">
          See all solutions
        </ButtonLink>
      </div>
    </section>
  );
}
