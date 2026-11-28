import { ServicesExplorer } from "@/components/home/services-explorer";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button-link";

export function ServicesSection() {
  return (
    <section aria-label="Our expertise" className="section-y border-t border-line bg-offwhite">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our expertise"
          title="Technology Expertise. Built Around Your Ambition."
          description="From building digital products to securing and scaling enterprise infrastructure, our multidisciplinary teams help businesses move from ideas to execution."
        />
        <div className="mt-14 lg:mt-20">
          <ServicesExplorer />
        </div>
        <div className="mt-10 flex justify-end">
          <ButtonLink href="/services" variant="link">
            View all services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
