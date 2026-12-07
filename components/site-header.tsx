"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={cn(
          "font-display text-[1.35rem] font-medium tracking-[0.16em]",
          light ? "text-ivory" : "text-ink",
        )}
      >
        PHOENIX
      </span>
      <span
        className={cn(
          "mt-1 text-[8px] font-medium uppercase tracking-[0.42em]",
          light ? "text-ivory/60" : "text-copper",
        )}
      >
        Medspa
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <>
      <div className="relative z-40 bg-espresso text-ivory">
        <div className="container-luxe flex min-h-9 items-center justify-between gap-4 py-2">
          <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/70">
            Physician-led aesthetics · Phoenix &amp; Mesa
          </p>
          <div className="hidden items-center gap-5 text-[10px] uppercase tracking-[0.18em] text-ivory/70 sm:flex">
            <span>Injecting since 2014</span>
            <span className="h-3 w-px bg-ivory/20" aria-hidden="true" />
            <a
              href={site.phoneHref}
              className="transition-colors hover:text-ivory"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-porcelain/95 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "border-line shadow-[0_8px_30px_rgba(44,34,28,0.06)]" : "border-transparent",
        )}
      >
        <div className="container-luxe flex h-[76px] items-center justify-between gap-6 md:h-[86px]">
          <Link href="/" aria-label="Phoenix Medspa — home" className="flex items-center gap-3.5">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 object-contain md:h-11 md:w-11"
              priority
            />
            <Wordmark />
          </Link>

          <div ref={navRef} className="hidden items-center gap-8 lg:flex">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-7">
                {mainNav.map((item) =>
                  item.children ? (
                    <li key={item.label} className="relative">
                      <button
                        type="button"
                        className="flex items-center gap-1.5 py-8 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-copper"
                        aria-expanded={openMenu === item.label}
                        aria-haspopup="true"
                        onClick={() =>
                          setOpenMenu(openMenu === item.label ? null : item.label)
                        }
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-3 w-3 transition-transform duration-300",
                            openMenu === item.label && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className={cn(
                          "absolute left-1/2 top-full w-[min(42rem,80vw)] -translate-x-1/2 border border-line bg-porcelain p-8 shadow-[0_24px_60px_rgba(44,34,28,0.10)] transition-all duration-200",
                          openMenu === item.label
                            ? "visible translate-y-0 opacity-100"
                            : "invisible -translate-y-1 opacity-0",
                        )}
                      >
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group border-b border-line/70 py-4 last:border-b-0"
                            >
                              <span className="flex items-center justify-between gap-3">
                                <span className="font-display text-xl text-ink transition-colors group-hover:text-copper">
                                  {child.label}
                                </span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0 text-clay transition-all group-hover:translate-x-1 group-hover:text-copper"
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-muted">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                          <Link
                            href={item.href}
                            className="text-[10px] uppercase tracking-[0.2em] text-copper hover:text-espresso"
                          >
                            View all {item.label.toLowerCase()}
                          </Link>
                          <Link
                            href="/book-now"
                            className="text-[10px] uppercase tracking-[0.2em] text-espresso hover:text-copper"
                          >
                            Book a consultation
                          </Link>
                        </div>
                      </div>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={cn(
                          "py-8 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-copper",
                          pathname === item.href ? "text-copper" : "text-espresso",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-5 border-l border-line pl-6">
              <a
                href={site.phoneHref}
                className="flex items-center gap-2 text-xs text-muted transition-colors hover:text-espresso"
                aria-label={`Call Phoenix Medspa at ${site.phoneDisplay}`}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">{site.phoneDisplay}</span>
              </a>
              <Link
                href="/book-now"
                className="inline-flex min-h-11 items-center gap-3 bg-espresso px-6 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
              >
                Book
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-line text-espresso lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 top-[112px] z-40 overflow-y-auto bg-porcelain lg:hidden"
        >
          <nav aria-label="Mobile" className="container-luxe flex min-h-full flex-col pb-32 pt-8">
            <ul className="divide-y divide-line border-y border-line">
              {mainNav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
                        <span className="font-display text-3xl text-ink">{item.label}</span>
                        <ChevronDown className="h-5 w-5 text-copper transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="pb-4">
                        <Link
                          href={item.href}
                          className="mb-2 block py-2 text-[11px] uppercase tracking-[0.18em] text-copper"
                        >
                          All {item.label.toLowerCase()}
                        </Link>
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block border-t border-line/60 py-3.5"
                          >
                            <span className="block text-[15px] text-ink">{child.label}</span>
                            <span className="mt-0.5 block text-xs text-muted">
                              {child.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-5"
                    >
                      <span className="font-display text-3xl text-ink">{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-copper" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3">
              <Link
                href="/book-now"
                className="flex min-h-14 items-center justify-between bg-espresso px-6 text-[11px] uppercase tracking-[0.18em] text-ivory"
              >
                Book an appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={site.phoneHref}
                className="flex min-h-14 items-center gap-3 border border-line px-6 text-sm text-espresso"
              >
                <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                Call or text {site.phoneDisplay}
              </a>
            </div>

            <div className="mt-8 space-y-2 text-xs leading-5 text-muted">
              <p>Phoenix · 3115 E Indian School Rd, Suite 51</p>
              <p>Mesa · 1061 N Dobson Rd, #110, Suite 5</p>
              <p>{site.email}</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
