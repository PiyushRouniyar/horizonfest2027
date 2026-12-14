"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EVENT_CONFIG, NAV_ITEMS } from "@/config/tournament";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full max-w-full overflow-x-clip transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-frost/15 bg-abyss/90 text-snow shadow-[0_6px_30px_rgba(3,9,18,0.65)] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-abyss/75 to-transparent text-snow"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Left: Brand Identity */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost"
        >
          <Image
            src="/images/logo-ai-horizon.png"
            alt="AI Horizon"
            width={769}
            height={384}
            className="h-7 w-auto shrink-0 object-contain sm:h-8"
          />
          <span aria-hidden="true" className="h-6 w-px bg-frost/25" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.08em] text-snow sm:text-base">
              {EVENT_CONFIG.eventName}
            </span>
            <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.18em] text-frost">
              {EVENT_CONFIG.organizer}
            </span>
          </div>
        </a>

        {/* Right: Desktop Links + Primary CTA */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium tracking-wide text-ice/80 transition-colors duration-200 hover:text-snow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#games"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-frost/70 bg-gradient-to-r from-snow to-ice px-5 py-2.5 text-xs font-extrabold tracking-[0.14em] text-navy shadow-[0_6px_22px_rgba(168,211,245,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(168,211,245,0.48)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[180%] -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[260%]"
            />
            <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
            <span className="relative z-10">REGISTER NOW</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-snow transition-colors hover:bg-arena md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-frost/15 bg-storm px-5 pb-6 pt-4 text-snow shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ice transition-colors hover:bg-arena hover:text-snow"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-frost/15 pt-4">
              <a
                href="#games"
                onClick={handleNavClick}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-frost/70 bg-gradient-to-r from-snow to-ice px-6 text-xs font-extrabold tracking-[0.14em] text-navy shadow-[0_8px_24px_rgba(168,211,245,0.3)] transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                REGISTER NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
