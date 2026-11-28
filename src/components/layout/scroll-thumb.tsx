"use client";

import { useEffect, useRef } from "react";

const INSET = 4;
const MIN_HEIGHT = 48;

/**
 * A page scroll thumb with no track, drawn over the content. Scrolling itself
 * stays native (wheel, keyboard, anchors); this only shows the position and
 * allows dragging. Touch devices keep their own overlay scrollbars.
 */
export function ScrollThumb() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thumb = ref.current;
    if (!thumb) return;
    const root = document.documentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let travel = 0;
    let drag: { y: number; scroll: number } | null = null;

    const draw = () => {
      frame = 0;
      const scrollable = root.scrollHeight - window.innerHeight;
      const active = finePointer.matches;
      root.toggleAttribute("data-overlay-scroll", active);
      thumb.hidden = !active || scrollable <= 1;
      if (thumb.hidden) return;
      const track = window.innerHeight - INSET * 2;
      const height = Math.max(MIN_HEIGHT, (track * window.innerHeight) / root.scrollHeight);
      travel = track - height;
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
      thumb.style.height = `${height}px`;
      thumb.style.transform = `translateY(${INSET + progress * travel}px)`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(draw);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      event.preventDefault();
      thumb.setPointerCapture(event.pointerId);
      thumb.dataset.dragging = "";
      drag = { y: event.clientY, scroll: window.scrollY };
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || travel <= 0) return;
      const ratio = (root.scrollHeight - window.innerHeight) / travel;
      // "instant" overrides the smooth scrolling set on <html>.
      window.scrollTo({ top: drag.scroll + (event.clientY - drag.y) * ratio, behavior: "instant" });
    };
    const onUp = () => {
      drag = null;
      delete thumb.dataset.dragging;
    };

    // The page height changes with navigation, accordions and lazy content.
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    finePointer.addEventListener("change", schedule);
    thumb.addEventListener("pointerdown", onDown);
    thumb.addEventListener("pointermove", onMove);
    thumb.addEventListener("pointerup", onUp);
    thumb.addEventListener("lostpointercapture", onUp);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      finePointer.removeEventListener("change", schedule);
      thumb.removeEventListener("pointerdown", onDown);
      thumb.removeEventListener("pointermove", onMove);
      thumb.removeEventListener("pointerup", onUp);
      thumb.removeEventListener("lostpointercapture", onUp);
      root.removeAttribute("data-overlay-scroll");
    };
  }, []);

  return (
    <div ref={ref} hidden aria-hidden className="group fixed top-0 right-0 z-[45] flex w-3.5 touch-none justify-center select-none [&[hidden]]:hidden">
      <span className="h-full w-1.5 rounded-full bg-[color-mix(in_oklab,var(--tg-forest)_55%,var(--tg-sage))] shadow-[0_0_0_1px_rgb(255_255_255/0.45)] transition-[width,background-color] duration-200 group-hover:w-2.5 group-hover:bg-forest group-data-dragging:w-2.5 group-data-dragging:bg-clay" />
    </div>
  );
}
