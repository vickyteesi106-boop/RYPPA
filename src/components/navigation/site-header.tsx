"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/navigation/brand-mark";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { CtaLink } from "@/components/ui/button";
import { navigation, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled || open
          ? "border-line bg-bg-raised/98"
          : "border-transparent bg-bg/80",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <BrandMark />

        <div className="flex items-center gap-3 lg:gap-6">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "link-underline inline-flex min-h-6 items-center text-sm transition-colors duration-150",
                    active ? "text-forest" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />

          <div className="hidden lg:block">
            <CtaLink href={site.paths.platform} className="min-h-10 px-4 py-2">
              Assess produce
            </CtaLink>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line bg-bg-raised lg:hidden"
        >
          <div className="container-page flex flex-col py-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-line py-3.5 text-base",
                  pathname === item.href ? "text-forest" : "text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="py-4">
              <CtaLink href={site.paths.platform} className="w-full">
                Assess produce
              </CtaLink>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
