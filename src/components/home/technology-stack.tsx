import { cn } from "cn";

import { TechnologyTabs } from "@/components/home/technology-tabs";
import { SectionHeading } from "@/components/shared/section-heading";
import { technologyStack, type Technology } from "@/data/technology";
import { glyphs, logos, type Logo } from "@/data/technology-logos";

/** True when a brand colour is too light to read on a white chip. */
function isPale(hex: string) {
  const [r, g, b] = [0, 2, 4].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35;
}

/** The technology's mark in its own colours, on whichever chip gives it contrast. */
function Mark({ item }: { item: Technology }) {
  const chip =
    "flex size-12 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none";

  if (item.glyph) {
    const Glyph = glyphs[item.glyph];
    return (
      <span className={cn(chip, "bg-paper text-forest")}>
        <Glyph aria-hidden strokeWidth={1.6} className="size-7" />
      </span>
    );
  }

  const logo: Logo = logos[item.logo];
  // Test for viewBox: Simple Icons objects also carry an `svg` string.
  if ("viewBox" in logo) {
    return (
      <span className={cn(chip, "bg-paper")}>
        {/* Static markup from our own source file (brand-svgs.ts). */}
        <svg viewBox={logo.viewBox} aria-hidden className="size-9" dangerouslySetInnerHTML={{ __html: logo.svg }} />
      </span>
    );
  }
  return (
    <span className={cn(chip, isPale(logo.hex) ? "bg-night ring-1 ring-white/15" : "bg-paper")}>
      <svg viewBox="0 0 24 24" aria-hidden className="size-7" fill={`#${logo.hex}`}>
        <path d={logo.path} />
      </svg>
    </span>
  );
}

export function TechnologyStack() {
  const pillars = technologyStack.map(({ pillar, categories }) => ({
    label: pillar,
    categories: categories.map(({ id, category, icon: Icon, summary, items }) => ({
      id,
      name: category,
      count: items.length,
      icon: <Icon aria-hidden strokeWidth={1.6} className="size-[1.125rem] shrink-0" />,
      panel: (
        <div className="flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.05] p-5 sm:p-8">
          <div className="flex items-start gap-5">
            <span aria-hidden className="hidden size-16 shrink-0 items-center justify-center rounded-xl bg-clay-soft text-clay-deep sm:flex">
              <Icon strokeWidth={1.4} className="size-8" />
            </span>
            <div>
              <p className="eyebrow text-sage">{pillar}</p>
              <h3 className="mt-2 text-title text-white">{category}</h3>
              <p className="mt-2 max-w-xl text-white/70">{summary}</p>
            </div>
          </div>
          <ul aria-label={`${category} technologies`} className="mt-7 grid grid-cols-2 gap-3 border-t border-white/12 pt-7 xl:grid-cols-3">
            {items.map((item, i) => (
              <li
                key={item.name}
                className="rise group flex flex-col items-start gap-3 rounded-xl border border-white/10 bg-forest-deep/80 p-3.5 transition-[background-color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-sage/70 hover:bg-forest motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-4"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <Mark item={item} />
                <span className="max-w-full min-w-0">
                  <span className="block text-[0.9375rem] leading-snug font-medium wrap-anywhere text-white">{item.name}</span>
                  {item.platform && <span className="mt-0.5 block text-xs text-white/60">{item.platform}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ),
    })),
  }));

  return (
    <section aria-label="Our technology stack" className="on-dark section-y relative isolate overflow-hidden bg-forest-deep text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div aria-hidden className="absolute -top-48 right-0 -z-10 size-[36rem] rounded-full bg-sage/20 blur-[130px]" />
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow="Technology stack"
          title="Powered by the Right Technologies."
          description="A representative view of the tools we work with. We choose them to suit the problem, your team and what has to be maintained afterwards."
        />
        <div className="mt-14 lg:mt-20">
          <TechnologyTabs pillars={pillars} />
        </div>
      </div>
    </section>
  );
}
