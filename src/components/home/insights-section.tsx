import { FeaturedInsight, InsightRow } from "@/components/insights/insight-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { getLatestInsights } from "@/lib/insights";

/** Editorial spread on the home page, shown while `features.insights` is true. */
export async function InsightsSection() {
  const [lead, ...rest] = await getLatestInsights();
  // Never show an empty public section.
  if (!lead) return null;

  return (
    <section aria-label="Insights" className="section-y border-t border-line bg-offwhite">
      <div className="container-page">
        <SectionHeading
          eyebrow="Insights"
          title={
            <>
              Ideas Worth <em className="text-forest">Putting to Work.</em>
            </>
          }
          description="Practical thinking on artificial intelligence, software engineering, security, cloud and the way good teams build."
        />
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="reveal lg:col-span-7">
            <FeaturedInsight insight={lead} />
          </div>
          <div className="flex flex-col lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {rest.slice(0, 3).map((insight) => (
                <li key={insight.slug} className="reveal">
                  <InsightRow insight={insight} />
                </li>
              ))}
            </ul>
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <ButtonLink href="/insights" size="lg" className="w-full sm:w-auto">
                Read all insights
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
