"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation"; 

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/coaching", label: "Coaching" },
  { href: "/programs", label: "Programs" },
  { href: "/custom-programs", label: "Custom programs" },
  { href: "/contact", label: "Contact" },
] as const;

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-black"
      role="banner"
      aria-label="Site header"
    >
      <nav
          className="relative mx-auto flex max-w-7xl items-center justify-center px-4 py-2 sm:px-6 sm:py-2"
          aria-label="Main navigation"
        >
          {/* Left side */}
          <div className="flex items-center gap-8">
            {/* Horizontal logo */}
            <Link
              href="/"
              className="flex items-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              aria-label="Go to home"
            >
              <Image
                src="/horizontal logo 2.png"
                alt="Wang Training Systems"
                width={200}
                height={100}
                className="h-auto w-[180px] sm:w-[220px] object-contain"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <ul className="hidden sm:flex items-center gap-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
                    aria-label={`Go to ${item.label}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hamburger */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white sm:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          {/* Mobile menu */}
          <ul
            className={`
              ${
                menuOpen ? "flex" : "hidden"
              }
              absolute left-0 top-full w-full flex-col bg-black px-6 py-4
              sm:hidden
            `}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                  aria-label={`Go to ${item.label}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
    </header>
  );
};