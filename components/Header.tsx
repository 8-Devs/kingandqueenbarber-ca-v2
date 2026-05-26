"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandMark } from "./BrandMark";
import { SITE, NAV } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [open]);

  // Tighten the header background once you scroll past the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxe ${
        scrolled || open
          ? "bg-obsidian/95 backdrop-blur-md border-b border-graphite"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-20">
        <Link href="/" aria-label={`${SITE.fullName} home`}>
          <BrandMark />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[12px] font-sans uppercase tracking-eyebrow transition-colors duration-300 ${
                  active ? "text-champagne" : "text-ivory/80 hover:text-champagne"
                }`}
              >
                {item.label}
                {active && <span className="absolute -bottom-2 left-0 right-0 h-px bg-champagne" />}
              </Link>
            );
          })}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={SITE.phoneHref}
            className="hidden md:inline text-[12px] uppercase tracking-eyebrow text-ivory/80 hover:text-champagne transition-colors"
          >
            {SITE.phone}
          </a>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 !text-[11px]"
          >
            Book Now
          </a>

          {/* Hamburger — mobile / tablet only */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden relative inline-flex items-center justify-center w-10 h-10 text-ivory hover:text-champagne transition-colors"
          >
            <span className={`absolute h-px w-6 bg-current transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-px w-6 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-px w-6 bg-current transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={`lg:hidden fixed left-0 right-0 top-20 bottom-0 bg-obsidian transition-all duration-500 ease-luxe ${
          open ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-2"
        }`}
      >
        <div className="container-x flex flex-col h-full pt-8 pb-12 overflow-y-auto">
          <p className="eyebrow mb-8">Menu</p>
          <nav className="flex flex-col">
            {NAV.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-baseline justify-between py-5 border-b border-graphite hover:border-champagne transition-colors"
              >
                <span className="font-display text-3xl text-ivory group-hover:text-champagne transition-colors">
                  {item.label}
                </span>
                <span className="font-sans text-xs text-parchment/60 tabular-nums">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-12 flex flex-col gap-4">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              Book an Appointment
            </a>
            <a href={SITE.phoneHref} className="btn-ghost w-full">
              Call {SITE.phone}
            </a>
          </div>

          <div className="mt-auto pt-12">
            <p className="eyebrow mb-3">Visit</p>
            <p className="font-serif text-lg text-ivory leading-snug">{SITE.address.full}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
