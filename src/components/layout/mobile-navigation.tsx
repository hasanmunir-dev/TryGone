"use client";

import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, Plus, X } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { mainNav, megaMenu } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function MobileNavigation({ pathname }: { pathname: string }) {
  // Tied to the path it was opened on, so navigating (including Back) closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  // Close automatically if the viewport grows into the desktop navigation.
  useLayoutEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && setOpenOn(null);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const linkClass =
    "flex w-full items-center justify-between border-b border-white/12 py-4 text-left font-serif text-[1.75rem] leading-none text-white aria-[current=page]:text-sage";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => setOpenOn(next ? pathname : null)}>
      <Dialog.Trigger className="-mr-2 inline-flex size-11 items-center justify-center rounded-(--radius) lg:hidden" aria-label="Open menu">
        <Menu aria-hidden className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-night text-white transition duration-300 data-ending-style:-translate-y-3 data-ending-style:opacity-0 data-starting-style:-translate-y-3 data-starting-style:opacity-0 motion-reduce:transition-none">
          <Dialog.Title className="sr-only">Site menu</Dialog.Title>
          <div className="container-page flex h-(--header-h) shrink-0 items-center justify-between">
            <div onClick={close}>
              <Logo />
            </div>
            <Dialog.Close className="-mr-2 inline-flex size-11 items-center justify-center rounded-(--radius)" aria-label="Close menu">
              <X aria-hidden className="size-6" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="container-page flex-1 pb-10">
            <ul>
              {mainNav.map((item) =>
                item.href === "/services" ? (
                  <li key={item.href}>
                    <Accordion.Root>
                      <Accordion.Item>
                        <Accordion.Header>
                          <Accordion.Trigger className={`${linkClass} group`}>
                            {item.label}
                            <Plus aria-hidden className="size-6 transition-transform group-data-panel-open:rotate-45" />
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
                          <div className="space-y-6 border-b border-white/12 py-5">
                            <Link href="/services" onClick={close} className="inline-block font-medium text-sage underline underline-offset-4">
                              All services
                            </Link>
                            {megaMenu.map((group) => (
                              <div key={group.title}>
                                <p className="eyebrow text-white/60">{group.title}</p>
                                <ul className="mt-2">
                                  {group.items.map((sub) => (
                                    <li key={sub.label}>
                                      <Link href={sub.href} onClick={close} className="block py-2 text-[0.9375rem] text-white/85">
                                        {sub.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </Accordion.Panel>
                      </Accordion.Item>
                    </Accordion.Root>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className={linkClass} aria-current={pathname === item.href ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
            <ButtonLink href="/contact" size="lg" variant="paper" className="mt-8 w-full" onClick={close}>
              Let&rsquo;s Talk
            </ButtonLink>
            <p className="mt-6 text-sm text-white/60">
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
                {siteConfig.email}
              </a>
            </p>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
