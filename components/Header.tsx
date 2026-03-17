"use client";

import Image from "next/image";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/coaching", label: "Coaching" },
  { href: "/programs", label: "Programs" },
  { href: "/custom-programs", label: "Custom programs" },
  { href: "/contact", label: "Contact" },
] as const;

export const Header = () => {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-black"
      role="banner"
      aria-label="Site header"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-6 py-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Go to home"
        >
          <Image
            src="/logo.svg"
            alt="Site logo"
            width={48}
            height={48}
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            priority
          />
        </Link>
        <ul className="ml-6 flex flex-wrap items-center gap-1 sm:gap-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
                tabIndex={0}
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
