"use client";

/**
 * Navbar — top navigation for the Wanderlast homepage.
 *
 * Layout: left links | centered logo | right auth links.
 * White bar with a small margin so the hero photo peeks around it.
 */

import Link from "next/link";
import Image from "next/image";
import { User } from "lucide-react";

/** Brand teal shared with Banner / WhyChoose / Testimonials — update all together on rebrand. */
const BRAND_TEAL = "#4AA8BE";

/**
 * Primary site links. `active: true` renders the teal underline
 * (only Home is active until real routing exists).
 */
const NAV_LINKS = [
  { label: "Home", href: "/", active: true },
  { label: "Destinations", href: "/destinations", active: false },
  { label: "My Bookings", href: "/bookings", active: false },
  { label: "Admin", href: "/admin", active: false },
] as const;

/** Account links on the right. Only Profile shows the person icon. */
const AUTH_LINKS = [
  { label: "Profile", href: "/profile", icon: true },
  { label: "Login", href: "/login", icon: false },
  { label: "Sign Up", href: "/signup", icon: false },
] as const;

export default function Navbar() {
  return (
    // z-10 keeps the bar above the banner if they ever overlap.
    <header className="relative z-10 mx-3 mt-3 rounded-lg bg-white shadow-sm">
      {/* Three groups spread with justify-between; logo is absolutely
          centered so uneven left/right link widths never shift it. */}
      <nav className="flex items-center justify-between gap-4 px-6 py-4">
        {/* Left: main navigation */}
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={
                  link.active
                    ? "font-medium underline underline-offset-4"
                    : "font-medium text-black/90 transition-colors hover:text-[#4AA8BE]"
                }
                // Inline style for the active teal — Tailwind can't generate
                // classes from runtime values the way a static string can.
                style={link.active ? { color: BRAND_TEAL } : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Center: brand wordmark (transparent PNG from public/images/) */}
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-label="Wanderlast home"
        >
          <Image
            src="/images/Wanderlast.png"
            alt="Wanderlast"
            width={160}
            height={28}
            className="h-auto w-[150px]"
            priority
          />
        </Link>

        {/* Right: profile + auth */}
        <ul className="flex items-center gap-7">
          {AUTH_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="flex items-center gap-1.5 font-medium text-black/90 transition-colors hover:text-[#4AA8BE]"
              >
                {link.icon && <User className="h-4 w-4" aria-hidden />}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
