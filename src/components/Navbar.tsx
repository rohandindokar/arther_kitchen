"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useScrollPosition } from "@/hooks/useScrollPosition";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/visit", label: "Visit" },
  { href: "/reservations", label: "Reservations" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const scrollY = useScrollPosition();
  const isHome = pathname === "/";
  const scrolled = scrollY > 60;
  const transparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
        transparent
          ? "bg-transparent border-b border-white/10"
          : "bg-cream/95 backdrop-blur-lg border-b border-gold/15 shadow-[0_1px_20px_-6px_rgba(0,0,0,0.08)]"
      }`}
    >
      <nav className="section-container py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <span
            className={`font-heading text-2xl md:text-[1.75rem] font-semibold italic tracking-wide transition-colors duration-500 ${
              transparent ? "text-cream" : "text-maroon"
            }`}
          >
            Arthur&apos;s
          </span>
          <span
            className={`font-heading text-2xl md:text-[1.75rem] font-light italic tracking-wide transition-colors duration-500 ${
              transparent ? "text-gold-light" : "text-gold"
            }`}
          >
            {" "}Theme
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative font-body text-sm uppercase tracking-[0.2em] transition-colors duration-300 pb-1 ${
                  pathname === link.href
                    ? transparent
                      ? "text-gold-light"
                      : "text-maroon"
                    : transparent
                    ? "text-cream/70 hover:text-cream"
                    : "text-brown-light/70 hover:text-maroon"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-gold" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="/reservations"
          className={`hidden md:inline-block px-7 py-2.5 text-xs uppercase tracking-[0.2em] font-body font-medium transition-[background-color,color,border-color] duration-300 rounded-none ${
            transparent
              ? "border border-gold-light/60 text-gold-light hover:bg-gold-light hover:text-ink"
              : "bg-maroon text-cream hover:bg-maroon-dark"
          }`}
        >
          Book a Table
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[1.5px] transition-[width,transform,opacity,background-color] duration-300 ${
                transparent ? "bg-cream" : "bg-maroon"
              } ${
                i === 0
                  ? mobileOpen
                    ? "w-6 rotate-45 translate-y-[7px]"
                    : "w-6"
                  : i === 1
                  ? mobileOpen
                    ? "w-6 opacity-0"
                    : "w-4"
                  : mobileOpen
                  ? "w-6 -rotate-45 -translate-y-[7px]"
                  : "w-6"
              }`}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-8 pt-2 bg-cream/98 backdrop-blur-xl">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block font-body text-sm uppercase tracking-[0.2em] py-3 border-b border-gold/8 transition-colors ${
                    pathname === link.href
                      ? "text-maroon font-medium"
                      : "text-brown-light/70"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/reservations"
            onClick={() => setMobileOpen(false)}
            className="block mt-6 bg-maroon text-cream text-center py-3.5 text-xs uppercase tracking-[0.2em] font-medium"
          >
            Book a Table
          </Link>
        </div>
      </div>
    </header>
  );
}
