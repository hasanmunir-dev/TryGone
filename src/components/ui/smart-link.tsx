import Link from "next/link"

/** Next.js Link for internal routes, a plain anchor for everything else. */
function SmartLink({ href, ...props }: Omit<React.ComponentProps<"a">, "href"> & { href: string }) {
  return /^(https?:|mailto:)/.test(href) ? <a href={href} {...props} /> : <Link href={href} {...props} />
}

export { SmartLink }
