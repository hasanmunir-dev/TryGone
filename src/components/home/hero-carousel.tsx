"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import * as m from "motion/react-m";
import { cn } from "cn";

import { ButtonLink } from "@/components/ui/button-link";
import { heroSlides } from "@/data/hero";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const SLIDE_MS = 7500;
const SWIPE_PX = 50;

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

const rise = {
  hidden: { opacity: 0, y: 28 },
  shown: (order: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.15 + order * 0.1, ease: [0.2, 0.7, 0.2, 1] as const } }),
};

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  // Slides whose photograph has been requested; the next one is warmed up too.
  const [loaded, setLoaded] = useState(() => new Set([0]));
  // Choosing a slide stops autoplay until the visitor presses play again.
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const pageHidden = useSyncExternalStore(subscribeToVisibility, () => document.hidden, () => false);
  const reducedMotion = usePrefersReducedMotion();
  const swipeStart = useRef<number | null>(null);

  const count = heroSlides.length;
  const autoplay = playing && !reducedMotion;
  const paused = hovering || focused || pageHidden;

  const show = (target: number) => {
    const next = (target + count) % count;
    setLoaded((current) => new Set([...current, next, (next + 1) % count]));
    setIndex(next);
  };
  const choose = (target: number) => {
    setPlaying(false);
    show(target);
  };

  const hoverProps = {
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === "mouse" && setHovering(true),
    onPointerLeave: () => setHovering(false),
  };

  const control = "inline-flex size-11 items-center justify-center rounded-full border border-white/35 transition-colors hover:bg-white hover:text-night";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What TryGone does"
      className="on-dark relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden bg-night text-white lg:max-h-[68rem]"
      onFocus={(event) => event.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") choose(index - 1);
        if (event.key === "ArrowRight") choose(index + 1);
      }}
      onTouchStart={(event) => (swipeStart.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (swipeStart.current === null) return;
        const distance = event.changedTouches[0].clientX - swipeStart.current;
        swipeStart.current = null;
        if (Math.abs(distance) > SWIPE_PX) choose(index + (distance < 0 ? 1 : -1));
      }}
    >
      {/* Photographs crossfade behind a consistent forest-tinted overlay. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {heroSlides.map((slide, i) => (
          <div key={slide.id} className={cn("absolute inset-0 transition-opacity duration-1000 motion-reduce:duration-0", i === index ? "opacity-100" : "opacity-0")}>
            {loaded.has(i) && (
              <Image
                src={slide.image.src}
                alt=""
                fill
                sizes="100vw"
                preload={i === 0}
                className={cn("object-cover", i === index && "hero-drift")}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-forest-deep/35 mix-blend-multiply" />
        <div className="absolute inset-0 bg-linear-to-r from-night/95 via-night/70 to-night/15" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-night to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-night/70 to-transparent" />
      </div>

      {/* All slides share one grid cell, so the height never jumps between them. */}
      <div className="container-page grid flex-1 items-end pt-[calc(var(--header-h)+2.5rem)] pb-10 md:pb-16" aria-live={autoplay ? "off" : "polite"}>
        {heroSlides.map((slide, i) => {
          const active = i === index;
          const Heading = i === 0 ? "h1" : "h2";
          const state = active ? "shown" : "hidden";
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${slide.label}`}
              inert={!active}
              className={cn("col-start-1 row-start-1 transition-[visibility] duration-500", active ? "visible" : "invisible")}
            >
              <div className="max-w-5xl" {...hoverProps}>
                <m.p variants={rise} custom={0} initial={false} animate={state} className="eyebrow flex items-center gap-3 text-sage">
                  <span aria-hidden className="size-2 bg-clay" />
                  {slide.label}
                </m.p>
                <m.div variants={rise} custom={1} initial={false} animate={state}>
                  <Heading className="mt-6 max-w-[17ch] font-serif text-hero text-white">{slide.title}</Heading>
                </m.div>
                <m.p variants={rise} custom={2} initial={false} animate={state} className="mt-6 max-w-xl text-lede text-white/80">
                  {slide.description}
                </m.p>
                <m.div variants={rise} custom={3} initial={false} animate={state} className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                  <ButtonLink href={slide.primary.href} variant="paper" size="lg">
                    {slide.primary.label}
                  </ButtonLink>
                  <ButtonLink href={slide.secondary.href} variant="outline-light" size="lg">
                    {slide.secondary.label}
                  </ButtonLink>
                </m.div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/15" {...hoverProps}>
        <div className="container-page flex items-center gap-4 py-4 md:gap-10 md:py-5">
          <ul className="grid flex-1 grid-cols-4 gap-2 md:gap-6">
            {heroSlides.map((slide, i) => (
              <li key={slide.id}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-current={i === index ? "true" : undefined}
                  aria-label={`Show slide ${i + 1}: ${slide.label}`}
                  className="group block w-full py-3 text-left"
                >
                  <span className="relative block h-0.5 overflow-hidden bg-white/25">
                    {i === index && (
                      <span
                        // Remounts for each slide, restarting the timer; finishing advances the carousel.
                        className="absolute inset-0 origin-left bg-white"
                        style={
                          autoplay
                            ? { animation: `tg-progress ${SLIDE_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }
                            : undefined
                        }
                        onAnimationEnd={() => show(index + 1)}
                      />
                    )}
                  </span>
                  <span className={cn("mt-3 hidden text-sm transition-colors md:block", i === index ? "text-white" : "text-white/55 group-hover:text-white")}>
                    {slide.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 gap-2">
            <button type="button" className={cn(control, "max-sm:hidden")} onClick={() => choose(index - 1)} aria-label="Previous slide">
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            {!reducedMotion && (
              <button type="button" className={control} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
                {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              </button>
            )}
            <button type="button" className={cn(control, "max-sm:hidden")} onClick={() => choose(index + 1)} aria-label="Next slide">
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
