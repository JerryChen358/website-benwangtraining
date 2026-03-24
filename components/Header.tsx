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
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Go to home"
        >
          <Image
            src="/vecteezy_golden-luxury-beauty-classic-letter-w-brand-icon_35880779.jpg"
            alt="Site logo"
            width={60}
            height={60}
            className="h-10 w-10 object-contain sm:h-12 sm:w-12 scale-150"
            priority
          />
        </Link>

        {isHome && (
          <div className="flex-1 text-center text-white sm:hidden">
            <h1 className="text-lg font-bold">Wang Training Systems</h1>
          </div>
        )}
      
        {!isHome && (
          <div className="hidden sm:flex flex-1 justify-center text-white font-bold text-lg sm:text-xl">
            Wang Training Systems
          </div>
        )}
        {/* Hamburger (mobile only) */}
        <button
          className="text-white sm:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* Navigation */}
        <ul
          className={`
            ${
              menuOpen ? "flex" : "hidden"
            }
            absolute left-0 top-full w-full flex-col bg-black px-6 py-4
            sm:static sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-4 sm:bg-transparent sm:p-0
          `}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setMenuOpen(false)} // closes menu on click (mobile)
                className="block rounded px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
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