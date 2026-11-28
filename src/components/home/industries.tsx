import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { industries } from "@/data/industries";

export function Industries() {
  return (
    <section aria-label="Industries we serve" className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industries"
          title="Industries We Serve"
          description="Different sectors bring different constraints. Our engineering adapts to the data, users and operations that define each one."
        />
        {/* A ruled matrix rather than separate cards; each cell floods with colour on hover. */}
        <ul className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <li key={industry.slug} className="border-r border-b border-line">
                <Link
                  href={`/industries#${industry.slug}`}
                  className="group relative isolate flex h-full flex-col overflow-hidden p-7 transition-colors duration-500 hover:text-paper focus-visible:text-paper md:p-9"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-forest-deep transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                  />
                  <span className="flex items-start justify-between">
                    <Icon aria-hidden strokeWidth={1.4} className="size-9 text-clay transition-colors group-hover:text-sage group-focus-visible:text-sage" />
                    <ArrowUpRight aria-hidden className="size-5 opacity-40 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </span>
                  <h3 className="mt-8 text-title">{industry.name}</h3>
                  <p className="mt-3 text-[0.9375rem] opacity-80">{industry.summary}</p>
                  <ul aria-label="Relevant capabilities" className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-sm sm:block sm:pt-6">
                    {industry.capabilities.slice(0, 3).map((capability) => (
                      <li key={capability} className="border-current/15 opacity-75 sm:border-t sm:py-2">
                        {capability}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
