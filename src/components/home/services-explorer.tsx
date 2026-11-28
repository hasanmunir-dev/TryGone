"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { cn } from "cn";

import { ButtonLink } from "@/components/ui/button-link";
import { getCategory, services } from "@/data/services";

/**
 * One list, two layouts: an accordion on small screens, and an index with a
 * large feature panel beside it on wide ones.
 */
export function ServicesExplorer() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const id = useId();

  return (
    <ul className="relative lg:min-h-[54rem]">
      {services.map((service, i) => {
        const open = i === active;
        const panelId = `${id}-${service.slug}`;
        const Icon = service.icon;
        return (
          <li key={service.slug} className="border-b border-line first:border-t lg:w-[40%]">
            <h3 className="font-sans">
              <button
                type="button"
                id={`${panelId}-button`}
                aria-expanded={open && expanded}
                aria-controls={panelId}
                onClick={() => {
                  setExpanded(i === active ? !expanded : true);
                  setActive(i);
                }}
                onPointerEnter={(event) => {
                  // Hover previews only where the panel sits beside the list.
                  if (event.pointerType === "mouse" && window.matchMedia("(min-width: 64rem)").matches) {
                    setActive(i);
                    setExpanded(true);
                  }
                }}
                className="group relative flex w-full items-center gap-4 py-5 text-left lg:py-[1.35rem]"
              >
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex size-10 shrink-0 items-center justify-center rounded-(--radius) border transition-colors duration-300",
                    open ? "border-forest bg-forest text-paper" : "border-line text-forest",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span
                  className={cn(
                    "flex-1 font-serif text-xl leading-tight transition-[color,transform] duration-300 sm:text-2xl lg:text-[1.4rem] xl:text-2xl",
                    open ? "text-forest-deep lg:translate-x-1" : "text-ink/75 group-hover:text-ink",
                  )}
                >
                  {service.name}
                </span>
                <ChevronDown
                  aria-hidden
                  className={cn("size-5 shrink-0 text-muted-foreground transition-transform lg:-rotate-90", open && expanded && "rotate-180 lg:-rotate-90 lg:text-clay")}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={`${panelId}-button`}
              className={cn(
                "lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%]",
                open ? cn(expanded ? "block" : "hidden", "lg:block") : "hidden",
              )}
            >
              <article className="rise mb-6 flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper lg:mb-0">
                <div className="relative aspect-[16/9] shrink-0 bg-forest-deep lg:aspect-auto lg:min-h-72 lg:flex-1">
                  {open && <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />}
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-forest-deep/80 via-forest-deep/10 to-transparent" />
                  <p className="eyebrow absolute bottom-5 left-6 text-white">{getCategory(service.category).name}</p>
                </div>
                <div className="p-6 md:p-9">
                  <p className="font-serif text-title text-ink">{service.summary}</p>
                  <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    {service.capabilities.map((capability) => (
                      <li key={capability.id} className="flex items-center gap-3 border-t border-line py-2.5 text-[0.9375rem] text-muted-foreground">
                        <span aria-hidden className="size-1.5 shrink-0 bg-clay" />
                        {capability.name}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <ButtonLink href={`/services/${service.slug}`}>
                      Learn more<span className="sr-only"> about {service.name}</span>
                    </ButtonLink>
                  </div>
                </div>
              </article>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
