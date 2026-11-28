import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { SolutionVisual } from "@/components/solutions/solution-visual";
import { getService } from "@/data/services";
import { solutionKindLabel } from "@/data/solutions";
import type { Solution } from "@/types/content";

export function KindBadge({ kind, className }: { kind: Solution["kind"]; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        kind === "product" ? "bg-clay-soft text-clay-deep" : "bg-sage-soft text-forest-deep",
        className,
      )}
    >
      {solutionKindLabel[kind]}
    </span>
  );
}

export function SolutionCard({ solution, tone = "light" }: { solution: Solution; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const tags = solution.technologies?.slice(0, 4) ?? solution.services.map((slug) => getService(slug)!.shortName);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border transition-colors",
        dark ? "border-white/12 bg-white/[0.04] hover:border-sage/60" : "border-line bg-paper hover:border-forest/50",
      )}
    >
      <div className="overflow-hidden">
        <SolutionVisual
          solution={solution}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <KindBadge kind={solution.kind} />
          <span className={cn("eyebrow", dark ? "text-white/55" : "text-muted-foreground")}>{solution.category}</span>
        </div>
        <h3 className={`mt-4 text-title ${dark ? "text-white" : "text-ink"}`}>
          {/* The stretched link makes the whole card clickable. */}
          <Link href={`/solutions/${solution.slug}`} className="after:absolute after:inset-0">
            {solution.title}
          </Link>
        </h3>
        <p className={cn("mt-3", dark ? "text-white/70" : "text-muted-foreground")}>{solution.summary}</p>
        <ul aria-label={solution.technologies ? "Technologies" : "Capabilities"} className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className={cn("rounded-full border px-3 py-1 text-xs", dark ? "border-white/20 text-white/75" : "border-line text-muted-foreground")}>
              {tag}
            </li>
          ))}
        </ul>
        <span aria-hidden className={cn("mt-auto inline-flex items-center gap-2 pt-7 text-sm font-medium", dark ? "text-sage" : "text-forest")}>
          View details
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
