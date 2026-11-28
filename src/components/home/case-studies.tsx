import { SectionHeading } from "@/components/shared/section-heading";
import { SolutionsCarousel } from "@/components/solutions/solutions-carousel";
import { ButtonLink } from "@/components/ui/button-link";

export function CaseStudies() {
  return (
    <section aria-label="Solutions and impact" className="on-dark section-y overflow-hidden bg-night text-white">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow="Solutions"
          title="Proven Solutions. Real-World Impact."
          description="Explore how thoughtful engineering and emerging technologies can solve complex problems, improve operations, and create better digital experiences."
        />
        <p className="mt-6 max-w-2xl text-sm text-white/55">
          “TryGone Product” marks work we have built. “Solution Showcase” illustrates how we would approach a problem; it is
          not a client project.
        </p>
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
