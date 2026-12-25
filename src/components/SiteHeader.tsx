"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { PRIMARY_NAV, SITE_META } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const navItems = PRIMARY_NAV;

  const menuId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync native popover toggle event with React state & aria-expanded
  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as Event & { newState?: "open" | "closed" };
      if (toggleEvent.newState) {
        setMenuOpen(toggleEvent.newState === "open");
      }
    };

    el.addEventListener("toggle", handleToggle);
    return () => el.removeEventListener("toggle", handleToggle);
  }, []);

  // Close mobile popover on route change
  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    try {
      if (Object.hasOwn(HTMLElement.prototype, "popover") && el.matches(":popover-open")) {
        el.hidePopover();
      }
    } catch {
      // Fallback for browsers without native popover
    }
    setMenuOpen(false);
  }, [pathname]);

  const handleMenuButtonClick = () => {
    const el = popoverRef.current;
    if (!el) return;
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      setMenuOpen((prev) => !prev);
    }
  };

  const closeMenu = () => {
    const el = popoverRef.current;
    if (!el) return;
    try {
      if (Object.hasOwn(HTMLElement.prototype, "popover") && el.matches(":popover-open")) {
        el.hidePopover();
      }
    } catch {
      // ignore
    }
    setMenuOpen(false);
  };

  const isCurrentRoute = (href: string, matchExact?: boolean) => {
    if (href.startsWith("/#") || href.startsWith("#")) return false;
    if (matchExact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#ddeceb] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:gap-6 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[18px] font-extrabold tracking-tight text-navy transition-colors hover:text-teal-dark sm:gap-3 sm:text-[21px]"
          aria-label="HEDEXCO Home"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[11px] bg-gradient-to-br from-navy via-teal to-cyan text-[11px] font-extrabold tracking-wider text-white shadow-xs sm:h-9 sm:w-9 sm:rounded-[14px] sm:text-xs"
          >
            HX
          </span>
          <span className="font-sans">{SITE_META.brand}</span>
        </Link>

        {/* Single semantic navigation landmark consistent across all pages (Prototype 02 pill container) */}
        <nav aria-label="Primary" className="flex items-center">
          <ul
            className="hidden items-center gap-1 rounded-full bg-[#f0f7f7] p-1.5 md:flex"
            role="list"
          >
            {navItems.map((item) => {
              const current = isCurrentRoute(item.href, item.matchExact);
              const isContact = item.label === "Contact";
              const isAbout = item.label === "About";
              const targetHref =
                isContact ? "#contact" : isAbout && isHome ? "#about" : item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={targetHref}
                    aria-current={current ? "page" : undefined}
                    className={`nav-link inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                      current
                        ? "bg-white text-navy shadow-2xs"
                        : "text-body hover:bg-white/75 hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile popover trigger */}
          <button
            type="button"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
            aria-expanded={menuOpen}
            onClick={handleMenuButtonClick}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center gap-1.5 rounded-full border border-border bg-[#f0f7f7] px-3.5 text-sm font-semibold text-navy transition-colors hover:bg-white md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          {/* Native Popover mobile menu */}
          <div
            id={menuId}
            ref={popoverRef}
            popover="auto"
            className={`hedexco-mobile-popover md:hidden ${menuOpen ? ":popover-open" : ""}`}
          >
            <ul className="flex flex-col gap-1" role="list">
              {navItems.map((item) => {
                const current = isCurrentRoute(item.href, item.matchExact);
                const isContact = item.label === "Contact";
                const isAbout = item.label === "About";
                const targetHref =
                  isContact ? "#contact" : isAbout && isHome ? "#about" : item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={targetHref}
                      onClick={closeMenu}
                      aria-current={current ? "page" : undefined}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                        current
                          ? "bg-seafoam font-semibold text-navy ring-1 ring-teal/30"
                          : "text-body hover:bg-seafoam/60 hover:text-navy"
                      }`}
                    >
                      <span>{item.label}</span>
                      {current && (
                        <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
