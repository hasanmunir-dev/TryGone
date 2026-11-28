import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { SmartLink } from "@/components/ui/smart-link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const columnTitle = "eyebrow text-sage";
  const link = "link-underline text-[0.9375rem] text-white/75 hover:text-white";

  return (
    <footer className="on-dark relative overflow-hidden bg-forest-deep text-white">
      <div className="container-page pt-20 pb-10">
        <div className="grid gap-14 xl:grid-cols-12 xl:gap-10">
          <div className="xl:col-span-3">
            <Logo />
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-white/70">
              A technology and software engineering company building digital products, intelligent systems and dependable
              infrastructure.
            </p>
            <p className="mt-4 text-sm text-white/55">{siteConfig.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 xl:col-span-9">
            {footerNav.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className={`${columnTitle} font-sans`}>{column.heading}</h2>
                <ul className="mt-5 space-y-3">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <SmartLink href={item.href} className={link}>
                        {item.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h2 className={`${columnTitle} font-sans`}>Connect</h2>
              <ul className="mt-5 space-y-3">
                {siteConfig.socials.map((social) => (
                  <li key={social.platform}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1`}>
                      {social.platform}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={`${link} wrap-anywhere`}>
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p aria-hidden className="mt-20 font-serif text-[clamp(4rem,19vw,17rem)] leading-[0.8] tracking-tight whitespace-nowrap text-white/[0.07] select-none">
          Try<span className="italic">Gone</span>
        </p>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-8 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/privacy" className="link-underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-underline">
              Terms &amp; Conditions
            </Link>
            <a href="#top" className="group inline-flex items-center gap-2 font-medium text-white">
              Back to top
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:bg-white group-hover:text-forest-deep">
                <ArrowUp aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
