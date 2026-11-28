import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";

import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import type { ImageAsset } from "@/types/content";

interface PageHeroProps {
  /** Breadcrumb trail after "Home"; the last entry is the current page. */
  trail: { name: string; path: string }[];
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: ImageAsset;
  children?: React.ReactNode;
  className?: string;
}

/** Dark opening block for inner pages. The transparent header sits on top of it. */
export function PageHero({ trail, title, intro, image, children, className }: PageHeroProps) {
  return (
    <section className={cn("on-dark relative isolate overflow-hidden bg-night text-white", className)}>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      {image ? (
        <>
          <Image src={image.src} alt="" fill sizes="100vw" preload className="-z-20 object-cover opacity-55" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/80 to-forest-deep/40" />
        </>
      ) : (
        <div
          aria-hidden
          className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(120%_100%_at_85%_0%,black,transparent_70%)]"
        />
      )}
      <div aria-hidden className="absolute -top-40 right-[-10%] -z-10 size-[36rem] rounded-full bg-forest/35 blur-[120px]" />

      <div className="container-page pt-[calc(var(--header-h)+3.5rem)] pb-16 md:pt-[calc(var(--header-h)+6rem)] md:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/65">
            <li>
              <Link href="/" className="link-underline">
                Home
              </Link>
            </li>
            {trail.map((item, index) => (
              <li key={item.path} className="flex items-center gap-2">
                <ChevronRight aria-hidden className="size-3.5" />
                {index === trail.length - 1 ? (
                  <span aria-current="page" className="text-white">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="link-underline">
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="rise mt-8 max-w-5xl text-hero">{title}</h1>
        {intro && <p className="rise mt-7 max-w-2xl text-lede text-white/80 [animation-delay:90ms]">{intro}</p>}
        {children && <div className="rise mt-9 flex flex-wrap items-center gap-4 [animation-delay:160ms]">{children}</div>}
      </div>
    </section>
  );
}
