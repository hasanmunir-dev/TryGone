import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  // Motion (fill wipe, sweep, lift, press, arrow swap) lives in globals.css under .btn*.
  "btn group/button inline-flex shrink-0 items-center justify-center rounded-(--radius) border border-transparent font-medium whitespace-nowrap outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "btn-solid bg-primary text-primary-foreground [--btn-fill:var(--tg-forest-deep)]",
        outline: "btn-outline border-ink/70 bg-transparent text-ink hover:border-ink hover:text-paper [--btn-fill:var(--tg-forest-deep)]",
        secondary: "btn-solid bg-sage-soft text-forest-deep hover:text-paper [--btn-fill:var(--tg-forest)]",
        paper: "btn-solid bg-paper text-forest-deep [--btn-fill:var(--tg-clay-soft)]",
        light: "btn-solid bg-white text-violet-deep [--btn-fill:var(--tg-violet-soft)]",
        "outline-light": "btn-outline border-white/55 bg-transparent text-white hover:border-white hover:text-night [--btn-fill:var(--tg-white)]",
        link: "btn-link h-auto! px-0! text-forest-deep underline decoration-1 underline-offset-[6px] decoration-clay hover:decoration-2",
      },
      size: {
        default: "h-11 gap-2 px-5 text-[0.9375rem]",
        sm: "h-10 gap-1.5 px-4 text-sm",
        lg: "h-13 gap-2.5 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
