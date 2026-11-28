"use client";

import { useSyncExternalStore } from "react";
import { Tabs } from "@base-ui/react/tabs";

const WIDE = "(min-width: 64rem)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

interface Pillar {
  label: string;
  categories: { id: string; name: string; count: number; icon: React.ReactNode; panel: React.ReactNode }[];
}

/**
 * Category list grouped by pillar beside the technology grid; a swipeable row of
 * pills on small screens. Icons and panels are rendered on the server.
 */
export function TechnologyTabs({ pillars }: { pillars: Pillar[] }) {
  // Arrow keys follow the visual direction of the list.
  const vertical = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => true);
  const categories = pillars.flatMap((pillar) => pillar.categories);

  return (
    <Tabs.Root defaultValue={categories[0].id} orientation={vertical ? "vertical" : "horizontal"} className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
      <Tabs.List
        activateOnFocus
        aria-label="Technology categories"
        className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) py-1 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-6 lg:overflow-visible lg:p-0 xl:col-span-3"
      >
        {pillars.map((pillar) => (
          // On small screens the wrapper disappears so every tab sits in one row.
          <div key={pillar.label} role="presentation" className="contents lg:flex lg:flex-col lg:gap-1">
            <span aria-hidden className="eyebrow hidden px-3 pb-2 text-sage lg:block">
              {pillar.label}
            </span>
            {pillar.categories.map((category) => (
              <Tabs.Tab
                key={category.id}
                value={category.id}
                className="group flex min-h-11 shrink-0 items-center gap-3 rounded-full border border-white/20 px-4 text-left text-sm whitespace-nowrap text-white/75 transition-colors hover:text-white data-active:border-paper data-active:bg-paper data-active:text-forest-deep lg:rounded-lg lg:border-transparent lg:px-3 lg:py-2 lg:text-[0.9375rem] lg:leading-snug lg:whitespace-normal lg:hover:bg-white/[0.07] lg:data-active:border-paper lg:data-active:bg-paper lg:data-active:font-medium"
              >
                {category.icon}
                <span className="flex-1">{category.name}</span>
                <span aria-hidden className="hidden min-w-7 rounded-full border border-current/25 px-1.5 py-0.5 text-center text-xs group-data-active:border-transparent group-data-active:bg-clay-soft group-data-active:text-clay-deep lg:inline-block">
                  {category.count}
                </span>
              </Tabs.Tab>
            ))}
          </div>
        ))}
      </Tabs.List>

      <div className="min-w-0 lg:col-span-8 lg:self-stretch xl:col-span-9">
        {categories.map((category) => (
          <Tabs.Panel key={category.id} value={category.id} keepMounted className="h-full outline-offset-8 [&[hidden]]:hidden">
            {category.panel}
          </Tabs.Panel>
        ))}
      </div>
    </Tabs.Root>
  );
}
