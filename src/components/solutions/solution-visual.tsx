import Image from "next/image";
import { cn } from "cn";

import type { Solution } from "@/types/content";

export function SolutionVisual({ solution, className, sizes, preload }: { solution: Solution; className?: string; sizes: string; preload?: boolean }) {
  return (
    <div className={cn("relative aspect-[8/5] overflow-hidden bg-forest-deep", className)}>
      <Image src={solution.image.src} alt={solution.image.alt} fill sizes={sizes} preload={preload} className="object-cover" />
    </div>
  );
}
