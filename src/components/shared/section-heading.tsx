import { cn } from "cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** "split" places the description beside the title on wide screens. */
  layout?: "stack" | "split";
  tone?: "light" | "dark";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeading({ eyebrow, title, description, layout = "split", tone = "light", className, children }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("grid gap-6", layout === "split" && "lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
      <div className={cn(layout === "split" && "lg:col-span-7")}>
        <p className={cn("eyebrow flex items-center gap-3", dark ? "text-sage" : "text-clay-deep")}>
          <span aria-hidden className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
        {/* Plain strings: cn() would treat custom sizes like text-headline as colours and drop them. */}
        <h2 className={`mt-5 text-headline ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      </div>
      {(description || children) && (
        <div className={cn(layout === "split" && "lg:col-span-5 lg:pb-2", layout === "stack" && "max-w-2xl")}>
          {description && <p className={`text-lede ${dark ? "text-white/75" : "text-muted-foreground"}`}>{description}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
