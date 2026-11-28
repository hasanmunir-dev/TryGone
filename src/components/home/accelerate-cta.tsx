"use client";

import * as m from "motion/react-m";

import { isoBlock } from "@/components/brand/iso";
import { ButtonLink } from "@/components/ui/button-link";

const lines = ["Let Us Accelerate", "Your Digital Ambitions."];

/** [x, y, width, depth, float delay] for the ascending tiles. */
const tiles: [number, number, number, number, number][] = [
  [90, 430, 150, 34, 0],
  [210, 350, 150, 52, 0.6],
  [330, 262, 150, 74, 1.2],
  [450, 164, 150, 100, 1.8],
];

export function AccelerateCta() {
  return (
    <section aria-labelledby="accelerate-title" className="on-dark relative isolate overflow-hidden bg-violet text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(100%_100%_at_80%_20%,black,transparent_75%)]" />
      <div aria-hidden className="absolute -top-48 -left-40 -z-10 size-[44rem] rounded-full bg-violet-deep blur-[100px]" />
      <div aria-hidden className="absolute -right-40 -bottom-64 -z-10 size-[40rem] rounded-full bg-violet-soft/35 blur-[130px]" />

      {/* Rising blocks: momentum, in the geometry of the TryGone mark. */}
      <svg aria-hidden viewBox="0 0 560 580" className="absolute -right-10 bottom-0 -z-10 hidden h-[88%] opacity-80 md:block">
        {tiles.map(([x, y, w, d, delay]) => {
          const block = isoBlock(x, y, w, d);
          return (
            <m.g
              key={x}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
              stroke="var(--tg-violet-soft)"
              strokeOpacity={0.7}
            >
              <polygon points={block.left} fill="var(--tg-violet-deep)" fillOpacity={0.75} />
              <polygon points={block.right} fill="var(--tg-violet-soft)" fillOpacity={0.18} />
              <polygon points={block.top} fill="var(--tg-violet-soft)" fillOpacity={0.32} />
            </m.g>
          );
        })}
      </svg>

      <div className="container-page py-[clamp(6rem,15vw,13rem)]">
        <h2 id="accelerate-title" className="max-w-[18ch] font-serif text-[clamp(2.75rem,7.6vw,7rem)] leading-[0.98] tracking-tight">
          {lines.map((line, i) => (
            <m.span
              key={line}
              className="block"
              initial={{ y: 48, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: i * 0.14, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {line}{" "}
            </m.span>
          ))}
        </h2>
        <m.div
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="mt-9 max-w-2xl text-lede text-white/85">
            Whether you&rsquo;re launching something new, modernizing existing systems, or exploring emerging technologies,
            TryGone brings the engineering expertise to move you forward.
          </p>
          <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contact" variant="light" size="lg">
              Let&rsquo;s Build Together
            </ButtonLink>
            <ButtonLink href="/services" variant="outline-light" size="lg">
              Explore Our Capabilities
            </ButtonLink>
          </div>
        </m.div>
      </div>
    </section>
  );
}
