import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { getService } from "@/data/services";
import type { Article, ImageAsset } from "@/types/content";

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const TAKEAWAYS = "Key takeaways";
const SOURCES = "Sources";

interface ArticleLayoutProps {
  article: Article;
  image: ImageAsset;
  /** Service slugs listed under the article. */
  services: string[];
  /** Optional references, shown after the takeaways. */
  sources?: { label: string; href: string }[];
  /** Optional call to action inside the takeaways panel. */
  link?: { label: string; href: string };
}

/** Long-form reading layout with a contents rail, shared by insights and solutions. */
export function ArticleLayout({ article, image, services, sources, link }: ArticleLayoutProps) {
  const contents = [...article.sections.map((section) => section.heading), TAKEAWAYS, ...(sources ? [SOURCES] : [])];

  return (
    <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <nav aria-label="In this article" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <p className="eyebrow text-muted-foreground">In this article</p>
          <ul className="mt-4 border-l border-line">
            {contents.map((heading) => (
              <li key={heading}>
                <a href={`#${anchor(heading)}`} className="block border-l-2 border-transparent py-2 pl-4 text-sm text-muted-foreground transition-colors hover:border-clay hover:text-ink">
                  {heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <article className="lg:col-span-8 lg:col-start-5 xl:col-span-7">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-sage-soft">
          <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>

        <div className="mt-12 space-y-5">
          {article.intro.map((paragraph, i) => (
            <p key={paragraph} className={i === 0 ? "font-serif text-title text-forest-deep" : "text-lede text-ink/80"}>
              {paragraph}
            </p>
          ))}
        </div>

        {article.sections.map((section) => (
          <section key={section.heading} id={anchor(section.heading)} className="mt-14">
            <h2 className="text-title">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed text-ink/80">
                {paragraph}
              </p>
            ))}
            {section.points && (
              <ul className="mt-6">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-4 border-t border-line py-4 text-ink/85 last:border-b">
                    <span aria-hidden className="mt-2 size-2 shrink-0 bg-clay" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {section.closing?.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg leading-relaxed text-ink/80">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section id={anchor(TAKEAWAYS)} className="on-dark mt-14 rounded-2xl bg-forest-deep p-7 text-white sm:p-10">
          <h2 className="text-title">{TAKEAWAYS}</h2>
          <ol className="mt-6">
            {article.takeaways.map((takeaway, i) => (
              <li key={takeaway} className="flex gap-5 border-t border-white/15 py-4">
                <span aria-hidden className="font-serif text-xl text-sage">
                  0{i + 1}
                </span>
                <span className="text-lg">{takeaway}</span>
              </li>
            ))}
          </ol>
          {link && (
            <div className="mt-6">
              {/* May wrap on very narrow screens. */}
              <ButtonLink href={link.href} variant="paper" className="h-auto min-h-11 max-w-full py-2.5 text-center whitespace-normal">
                {link.label}
              </ButtonLink>
            </div>
          )}
        </section>

        {sources && (
          <section id={anchor(SOURCES)} className="mt-14">
            <h2 className="text-title">{SOURCES}</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-muted-foreground">
              {sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="link-underline break-words">
                    {source.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mt-14 border-t border-line pt-8">
          <p className="eyebrow text-muted-foreground">Related services</p>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {services.map((slug) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="link-underline text-lg">
                  {getService(slug)!.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
