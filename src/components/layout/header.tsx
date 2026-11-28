"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { cn } from "cn";

import { Logo } from "@/components/brand/logo";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { mainNav } from "@/config/navigation";

const MENU_ID = "services-mega-menu";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Transparent over the dark page heroes, solid once scrolled or when the menu is open. */
export function Header() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 24, () => false);

  // The menu belongs to the path it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuOpen = openOn === pathname;
  const closeTimer = useRef<number | undefined>(undefined);
  const openedAt = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    if (!menuOpen) openedAt.current = performance.now();
    setOpenOn(pathname);
  };
  const closeMenu = () => {
    window.clearTimeout(closeTimer.current);
    setOpenOn(null);
  };

  useLayoutEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const hadFocus = document.getElementById(MENU_ID)?.contains(document.activeElement);
      setOpenOn(null);
      if (hadFocus) toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest("[data-mega-root]")) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,color] duration-300",
        solid ? "border-line bg-ivory/95 text-ink backdrop-blur-md" : "on-dark border-white/10 bg-transparent text-white",
        menuOpen && "bg-paper",
      )}
    >
      <div className="container-page flex h-(--header-h) items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-2">
            {mainNav.map((item) => {
              const link = (
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="link-underline inline-block py-1 text-sm whitespace-nowrap xl:text-[0.9375rem]"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              );

              if (item.href !== "/services") {
                return (
                  <li key={item.href} className="px-2 xl:px-2.5">
                    {link}
                  </li>
                );
              }

              return (
                <li
                  key={item.href}
                  data-mega-root
                  className="flex h-(--header-h) items-center pl-2 xl:pl-2.5"
                  onPointerEnter={(event) => event.pointerType === "mouse" && openMenu()}
                  onPointerLeave={(event) => {
                    if (event.pointerType !== "mouse") return;
                    closeTimer.current = window.setTimeout(() => setOpenOn(null), 160);
                  }}
                  onBlur={(event) => {
                    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
                  }}
                >
                  {link}
                  <button
                    ref={toggleRef}
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls={menuOpen ? MENU_ID : undefined}
                    aria-label="Services menu"
                    className="inline-flex size-7 items-center justify-center rounded-(--radius)"
                    onClick={() => {
                      // A click that follows a hover-open shouldn't immediately close it.
                      if (menuOpen && performance.now() - openedAt.current > 400) closeMenu();
                      else openMenu();
                    }}
                  >
                    <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-200", menuOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence>{menuOpen && <MegaMenu id={MENU_ID} onNavigate={closeMenu} />}</AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href="/contact" size="sm" variant={solid ? "default" : "paper"} className="max-sm:hidden">
            Let&rsquo;s Talk
          </ButtonLink>
          <MobileNavigation pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
