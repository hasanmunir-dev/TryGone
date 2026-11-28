"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as m from "motion/react-m";

import { ButtonLink } from "@/components/ui/button-link";
import { megaMenu } from "@/config/navigation";

export function MegaMenu({ id, onNavigate }: { id: string; onNavigate: () => void }) {
  return (
    <m.div
      id={id}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
      className="absolute inset-x-0 top-full max-h-[calc(100svh-var(--header-h))] overflow-y-auto border-b border-line bg-paper text-ink shadow-[0_32px_48px_-32px_rgb(8_8_8/0.35)]"
    >
      <div className="container-page grid grid-cols-5 gap-x-6 py-10 xl:gap-x-10">
        {megaMenu.map((group, index) => (
          <m.div
            key={group.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.04 * index }}
            className="group/column border-t border-line pt-4 transition-colors hover:border-forest"
          >
            <Link
              href={group.href}
              onClick={onNavigate}
              className="flex min-h-12 items-start font-serif text-xl leading-tight text-forest-deep hover:text-forest"
            >
              {group.title}
            </Link>
            <ul className="mt-3 space-y-0.5">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="group/item -mx-2 flex items-start justify-between gap-2 rounded-(--radius) px-2 py-2 text-[0.875rem] leading-snug text-muted-foreground transition-colors hover:bg-sage-soft/60 hover:text-ink focus-visible:bg-sage-soft/60"
                  >
                    {item.label}
                    <ArrowRight
                      aria-hidden
                      className="mt-0.5 size-3.5 shrink-0 -translate-x-1 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        ))}
      </div>
      <div className="border-t border-line bg-ivory">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-4">
          <p className="text-sm text-muted-foreground">Not sure which capability fits? Describe the problem and we&rsquo;ll point you in the right direction.</p>
          <div className="flex items-center gap-6">
            <ButtonLink href="/services" variant="link" size="sm" onClick={onNavigate}>
              All services
            </ButtonLink>
            <ButtonLink href="/contact" size="sm" onClick={onNavigate}>
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </div>
    </m.div>
  );
}
