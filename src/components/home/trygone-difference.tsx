import { DifferenceExplorer } from "@/components/home/difference-explorer";
import { SectionHeading } from "@/components/shared/section-heading";

export function TryGoneDifference() {
  return (
    <section aria-label="The TryGone difference" className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why TryGone"
          title={
            <>
              The TryGone <em className="text-forest">Difference.</em>
            </>
          }
          description="We believe great technology comes from more than writing code. It takes thoughtful engineering, practical thinking, technical depth, and a commitment to getting things right."
        />
        <div className="mt-14 lg:mt-20">
          <DifferenceExplorer />
        </div>
      </div>
    </section>
  );
}
