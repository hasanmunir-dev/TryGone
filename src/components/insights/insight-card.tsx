import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { formatDate, readingMinutes } from "@/lib/insights";
import type { Insight } from "@/types/content";

function Meta({ insight, className }: { insight: Insight; className: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] sm:gap-x-3 sm:text-sm ${className}`}>
      <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
      <span aria-hidden className="size-1 rounded-full bg-current opacity-60" />
      <span>{readingMinutes(insight)} min read</span>
    </p>
  );
}

const zoom = "object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none";

/** The lead story: a magazine-style cover with the headline set over the photograph. */
export function FeaturedInsight({ insight }: { insight: Insight }) {
  return (
    <article className="on-dark group relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl bg-night text-white sm:min-h-[32rem]">
      <Image src={insight.image.src} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className={`-z-20 ${zoom}`} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/80 via-45% to-night/10" />
      <span
        aria-hidden
        className="absolute top-5 right-5 flex size-12 items-center justify-center rounded-full bg-paper text-forest-deep transition-transform duration-300 group-hover:rotate-45"
      >
        <ArrowUpRight className="size-5" />
      </span>
      <div className="p-6 sm:p-10">
        <p className="eyebrow inline-block rounded-full bg-paper px-3 py-1.5 text-forest-deep">{insight.category}</p>
        <h3 className="mt-5 max-w-2xl text-headline">
          <Link href={`/insights/${insight.slug}`} className="after:absolute after:inset-0">
            {insight.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-xl text-white/80">{insight.excerpt}</p>
        <Meta insight={insight} className="mt-6 text-white/70" />
      </div>
    </article>
  );
}

/** A compact list entry: text first, thumbnail to the side. */
export function InsightRow({ insight }: { insight: Insight }) {
  return (
    <article className="group relative flex items-center gap-5 py-6">
      <div className="min-w-0 flex-1">
        <p className="eyebrow text-clay-deep">{insight.category}</p>
        <h3 className="mt-2 text-xl leading-snug text-ink sm:text-[1.375rem]">
          <Link href={`/insights/${insight.slug}`} className="after:absolute after:inset-0 group-hover:text-forest">
            {insight.title}
          </Link>
        </h3>
        <Meta insight={insight} className="mt-3 text-muted-foreground" />
      </div>
      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-sage-soft sm:size-28">
        <Image src={insight.image.src} alt="" fill sizes="7rem" className={zoom} />
      </div>
    </article>
  );
}

export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-sage-soft">
        <Image src={insight.image.src} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" className={zoom} />
      </div>
      <p className="eyebrow mt-5 text-clay-deep">{insight.category}</p>
      <h3 className="mt-3 text-title text-ink">
        <Link href={`/insights/${insight.slug}`} className="after:absolute after:inset-0 group-hover:text-forest">
          {insight.title}
        </Link>
      </h3>
      <p className="mt-3 text-muted-foreground">{insight.excerpt}</p>
      <Meta insight={insight} className="mt-auto pt-5 text-muted-foreground" />
    </article>
  );
}
