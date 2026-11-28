"use client";

import { useState } from "react";
import { cn } from "cn";

import { isoBlock } from "@/components/brand/iso";
import { differentiators } from "@/data/company";

/** Grid positions (column, row) on the isometric plane, back to front. */
const cells: [number, number][] = [
  [0, 0],
  [1, 0],
  [0, 1],
  [2, 0],
  [1, 1],
  [2, 1],
];

const TILE = 190;
const centre = ([col, row]: [number, number]) => ({
  x: 240 + (col - row) * (TILE / 2 + 5),
  y: 150 + (col + row) * (TILE * 0.29 + 5),
});

export function DifferenceExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="max-lg:hidden">
        <div className="sticky top-[calc(var(--header-h)+2rem)]">
          <div className="relative overflow-hidden rounded-xl bg-forest-deep p-6">
            <div aria-hidden className="bg-grid absolute inset-0 text-white" />
            <svg viewBox="0 0 570 520" aria-hidden className="relative w-full">
              {differentiators.map((item, i) => {
                const { x, y } = centre(cells[i]);
                const block = isoBlock(x, y, TILE, 34);
                const on = i === active;
                const Icon = item.icon;
                return (
                  <g
                    key={item.title}
                    onPointerEnter={() => setActive(i)}
                    className="cursor-pointer transition-transform duration-500 ease-out motion-reduce:transition-none"
                    style={{ transform: `translateY(${on ? -34 : 0}px)` }}
                  >
                    <polygon points={block.left} fill="var(--tg-clay)" opacity={on ? 1 : 0.45} className="transition-opacity duration-500" />
                    <polygon points={block.right} fill="var(--tg-sage)" opacity={on ? 1 : 0.45} className="transition-opacity duration-500" />
                    <polygon
                      points={block.top}
                      fill={on ? "var(--tg-paper)" : "var(--tg-forest)"}
                      stroke="var(--tg-paper)"
                      strokeOpacity={0.8}
                      strokeWidth={2.5}
                      className="transition-[fill] duration-500"
                    />
                    <Icon x={x - 22} y={y - 22} width={44} height={44} strokeWidth={1.5} color={on ? "var(--tg-forest-deep)" : "var(--tg-paper)"} />
                  </g>
                );
              })}
            </svg>
            <p aria-hidden className="relative border-t border-white/15 pt-5 font-serif text-title text-white">
              <span key={active} className="rise inline-block">
                {differentiators[active].title}
              </span>
            </p>
          </div>
        </div>
      </div>

      <ol className="border-t border-line">
        {differentiators.map((item, i) => {
          const Icon = item.icon;
          const on = i === active;
          return (
            <li key={item.title} className="reveal border-b border-line">
              <div
                onPointerEnter={() => setActive(i)}
                className={cn(
                  "group relative flex gap-5 py-8 transition-colors md:gap-7 md:py-10 lg:px-5",
                  on && "lg:bg-sage-soft/50",
                )}
              >
                <span aria-hidden className={cn("absolute inset-y-0 left-0 w-0.5 origin-top bg-clay transition-transform duration-500 max-lg:hidden", on ? "scale-y-100" : "scale-y-0")} />
                <span aria-hidden className="inline-flex size-12 shrink-0 items-center justify-center rounded-(--radius) bg-forest text-paper transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-title text-ink">
                    {/* Keyboard users drive the illustration by focusing each title. */}
                    <button type="button" aria-pressed={on} onFocus={() => setActive(i)} onClick={() => setActive(i)} className="text-left">
                      {item.title}
                    </button>
                  </h3>
                  <p className="mt-3 max-w-lg text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
