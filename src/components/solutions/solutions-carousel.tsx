"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "cn";

import { SolutionCard } from "@/components/solutions/solution-card";
import { solutionCategories, solutions } from "@/data/solutions";
import type { SolutionCategory } from "@/types/content";

/** Draggable, filterable row of solutions. */
export function SolutionsCarousel() {
  const [category, setCategory] = useState<SolutionCategory | "All">("All");
  const [viewportRef, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const visible = category === "All" ? solutions : solutions.filter((s) => s.category === category);

  // Subscribe to Embla as an external store so buttons and progress stay in step.
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!embla) return () => {};
      embla.on("select", onChange).on("reInit", onChange).on("scroll", onChange);
      return () => {
        embla.off("select", onChange).off("reInit", onChange).off("scroll", onChange);
      };
    },
    [embla],
  );
  const canPrev = useSyncExternalStore(subscribe, () => embla?.canScrollPrev() ?? false, () => false);
  const canNext = useSyncExternalStore(subscribe, () => embla?.canScrollNext() ?? false, () => true);
  const progress = useSyncExternalStore(
    subscribe,
    () => Math.round(Math.min(1, Math.max(0, embla?.scrollProgress() ?? 0)) * 100),
    () => 0,
  );

  const choose = (next: SolutionCategory | "All") => {
    setCategory(next);
    embla?.scrollTo(0, true);
  };

  const arrow = "inline-flex size-12 items-center justify-center rounded-full border border-white/30 transition-colors enabled:hover:bg-white enabled:hover:text-night disabled:opacity-35";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Solutions">
      <div className="container-page">
        <div role="group" aria-label="Filter by category" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {(["All", ...solutionCategories] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => choose(name)}
              className="min-h-11 shrink-0 rounded-full border border-white/20 px-4 text-sm text-white/75 transition-colors hover:border-white/60 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-night"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div ref={viewportRef} className="mt-8 overflow-hidden">
        {/* Padding aligns the first slide with the page container. */}
        <ul className="flex touch-pan-y items-stretch pl-[max(var(--gutter),calc((100%-var(--container-max))/2+var(--gutter)))]">
          {visible.map((solution, index) => (
            <li
              key={solution.slug}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${visible.length}`}
              onFocus={() => embla?.scrollTo(index)}
              className={cn("min-w-0 shrink-0 grow-0 basis-[86%] pr-5 sm:basis-[60%] lg:basis-[42%] xl:basis-[36%]", index === visible.length - 1 && "mr-[var(--gutter)]")}
            >
              <SolutionCard solution={solution} tone="dark" />
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page mt-10 flex items-center gap-6">
        <div aria-hidden className="h-px flex-1 bg-white/15">
          <div className="h-full origin-left bg-sage transition-transform duration-200" style={{ transform: `scaleX(${0.08 + (progress / 100) * 0.92})` }} />
        </div>
        <div className="flex gap-3">
          <button type="button" className={arrow} disabled={!canPrev} onClick={() => embla?.scrollPrev()} aria-label="Previous solutions">
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button type="button" className={arrow} disabled={!canNext} onClick={() => embla?.scrollNext()} aria-label="Next solutions">
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
