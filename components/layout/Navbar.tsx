"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "SMS", href: "/products/sms" },
  { label: "Hifz", href: "/products/hifz" },
  { label: "Our Story", href: "/our-story" },
];

const primaryCta =
  "rounded-full border border-gold/50 bg-gold/[0.08] font-semibold text-gold-light shadow-[0_8px_30px_rgba(201,160,61,0.04)] backdrop-blur-md transition-all duration-200 hover:border-gold/80 hover:bg-gold/[0.16] hover:text-[#f3cf78] hover:shadow-[0_8px_32px_rgba(201,160,61,0.10)]";

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-ink/90 shadow-[0_8px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="site-container flex h-20 items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Alfirdaus Technologies home"
        >
          <span
            className="relative flex size-10 shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            <Image
              src="/brand/alfirdaus-mark.png"
              alt=""
              width={160}
              height={160}
              priority
              sizes="40px"
              className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </span>

          <span className="hidden flex-col sm:flex">
            <span className="text-[1rem] font-medium tracking-[-0.025em] text-ivory">
              Alfirdaus
            </span>

            <span className="mt-0.5 text-[0.52rem] font-medium uppercase tracking-[0.2em] text-gold">
              Technologies
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border border-white/[0.1] bg-white/[0.04] p-1 shadow-[0_8px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl xl:flex"
        >
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.72rem] font-medium transition-all duration-200 ${
                  active
                    ? "bg-white/[0.1] text-ivory shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                    : "text-white/70 hover:bg-white/[0.055] hover:text-ivory"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            href="/contact"
            className="rounded-full border border-white/[0.12] px-4 py-2.5 text-[0.72rem] font-medium text-white/75 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.05] hover:text-ivory"
          >
            Contact
          </Link>

          <Link
            href="/contact"
            className={`${primaryCta} px-5 py-2.5 text-[0.75rem]`}
          >
            Start a project
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="relative flex size-10 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.04] text-ivory transition-colors duration-200 hover:bg-white/[0.08] xl:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="relative block h-4 w-4" aria-hidden="true">
            <span
              className={`absolute left-0 top-[4px] h-px w-4 bg-current transition-all duration-200 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-[11px] h-px w-4 bg-current transition-all duration-200 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/[0.08] bg-ink/95 backdrop-blur-2xl transition-[max-height,opacity] duration-300 xl:hidden ${
          menuOpen
            ? "max-h-[34rem] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav className="site-container py-5" aria-label="Mobile navigation">
          <div className="flex flex-col">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-white/[0.08] py-4 text-sm transition-colors ${
                    active
                      ? "text-gold"
                      : "text-white/75 hover:text-ivory"
                  }`}
                >
                  <span>{item.label}</span>

                  <span
                    className={active ? "text-gold" : "text-white/60"}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="flex min-h-12 items-center justify-center rounded-full border border-white/[0.15] px-5 text-[0.75rem] font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/[0.04] hover:text-ivory"
            >
              Contact
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              className={`${primaryCta} flex min-h-12 items-center justify-center px-5 text-[0.75rem]`}
            >
              Start a project
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}