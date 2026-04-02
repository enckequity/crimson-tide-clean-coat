"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-crimson sm:text-xl">
              CRIMSON TIDE
            </span>
            <span className="text-[0.65rem] font-semibold tracking-[0.2em] text-slate uppercase sm:text-xs">
              Clean & Coat
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-charcoal transition-colors hover:text-crimson"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-charcoal transition-colors hover:text-crimson"
              data-track="header-phone"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-dark"
              data-track="header-cta"
            >
              Get a Free Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-md p-2 text-charcoal lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-white sm:top-20 lg:hidden">
          <nav className="flex flex-col px-6 py-6" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-light-gray py-4 text-lg font-medium text-charcoal transition-colors hover:text-crimson"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-2 rounded-lg border-2 border-crimson py-3 text-base font-semibold text-crimson"
                data-track="mobile-menu-phone"
                onClick={() => setMenuOpen(false)}
              >
                <Phone className="h-5 w-5" />
                {BUSINESS.phone}
              </a>
              <a
                href="#contact"
                className="rounded-lg bg-crimson py-3 text-center text-base font-semibold text-white"
                data-track="mobile-menu-cta"
                onClick={() => setMenuOpen(false)}
              >
                Get a Free Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
