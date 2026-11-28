import Link from "next/link"
import type { VariantProps } from "class-variance-authority"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"

type ButtonLinkProps = Omit<React.ComponentProps<"a">, "href"> &
  VariantProps<typeof buttonVariants> & {
    href: string
    /** Hide the trailing arrow. External destinations use a diagonal one. */
    arrow?: boolean
  }

/** A link styled as a button. Use for navigation; use Button for actions. */
function ButtonLink({ className, variant, size, arrow = true, href, children, ...props }: ButtonLinkProps) {
  const external = /^(https?:|mailto:)/.test(href)
  const Icon = external ? ArrowUpRight : ArrowRight
  const content = (
    <>
      {children}
      {arrow && (
        // Two copies: the first slides out on hover while the second slides in (see .btn-arrow).
        <span aria-hidden className="btn-arrow" data-external={external || undefined}>
          <Icon />
          <Icon />
        </span>
      )}
    </>
  )
  const classes = cn(buttonVariants({ variant, size }), className)

  return external ? (
    <a href={href} className={classes} {...props}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  )
}

export { ButtonLink }
