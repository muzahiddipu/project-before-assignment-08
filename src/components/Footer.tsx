"use client";

/**
 * Footer — site-wide footer at the bottom of the homepage.
 *
 * Structure:
 *   1. Brand block: large "Wanderlast" wordmark + tagline
 *   2. Four columns: Newsletter form | Quick Links | Support | Contact
 *   3. Bottom bar: copyright + social icons (X, LinkedIn, Instagram)
 *
 * Dark background contrasts with the rest of the page. Newsletter input
 * is visual only — wire it to an API route when backend exists.
 */

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * Brand social icons — lucide-react (this version) ships no brand logos,
 * so each is a small inline SVG path (viewBox 24×24, currentColor fill
 * so they inherit the footer's white text color).
 */

/** X (formerly Twitter) logo. */
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

/** LinkedIn logo. */
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/** Instagram logo. */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

/** Quick-link destinations — mirrors Navbar's primary routes. */
const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/bookings" },
  { label: "My Profile", href: "/profile" },
] as const;

/** Policy / help pages under Support. */
const SUPPORT_LINKS = [
  { label: "Help Center", href: "/help" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

/** Contact details shown as plain text (not links in the design). */
const CONTACT = {
  phone: "786 901 1622",
  email: "info@wandarland.com",
} as const;

/** Social profiles — swap hrefs for real account URLs when available. */
const SOCIALS = [
  { label: "X (Twitter)", href: "https://x.com", icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
] as const;

export default function Footer() {
  return (
    // bg-black matches the design; mt-auto pushes footer to the bottom
    // when the page content is shorter than the viewport.
    <footer className="mt-auto bg-black px-6 pt-16 pb-10 text-white md:px-16 md:pt-20">
      {/* ── Brand block ─────────────────────────────────────────────────── */}
      {/* Large wordmark + one-line tagline. Left-aligned as in the mock. */}
      <div className="max-w-3xl">
        {/* Extra-bold display size; font-inherit keeps it on the site font. */}
        <p className="text-5xl font-bold tracking-tight md:text-7xl">
          Wanderlast
        </p>
        <p className="mt-4 text-base text-gray-300 md:text-lg">
          Your gateway to extraordinary travel experiences around the world.
        </p>
      </div>

      {/* ── Link columns ────────────────────────────────────────────────── */}
      {/* Grid: stacks on mobile, four columns from lg up.
          Newsletter spans wider on large screens to fit the input. */}
      <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8">
        {/* Newsletter: short form with an arrow submit button */}
        <div>
          {/* Uppercase section labels shared by all four columns. */}
          <h3 className="text-sm font-semibold tracking-widest text-gray-300 uppercase">
            Newsletter
          </h3>
          <p className="mt-3 text-sm text-gray-400">
            Subscribe for exclusive travel deals and inspiration.
          </p>

          {/* Visual-only email field. `onSubmit` preventDefault stops a
              full page reload until a real handler is attached. */}
          <form
            className="mt-5 flex max-w-sm items-center bg-gray-800"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Enter email"
              className="w-full bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-gray-400 focus:outline-none"
            />
            {/* Icon-only submit; ArrowUpRight matches the ↗ in the design. */}
            <button
              type="submit"
              aria-label="Subscribe"
              className="px-4 text-white transition-opacity hover:opacity-70"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </button>
          </form>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <h3 className="text-sm font-semibold tracking-widest text-gray-300 uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Support / legal */}
        <nav aria-label="Support">
          <h3 className="text-sm font-semibold tracking-widest text-gray-300 uppercase">
            Support
          </h3>
          <ul className="mt-4 space-y-3">
            {SUPPORT_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact — plain text per the design (tel:/mailto: still usable) */}
        <div>
          <h3 className="text-sm font-semibold tracking-widest text-gray-300 uppercase">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-gray-300">
            <li>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-white"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-white"
              >
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────────── */}
      {/* Divider + copyright left / socials right. mt-14 separates it
          from the columns; border-t draws the hairline rule. */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-gray-800 pt-8 sm:flex-row sm:items-center">
        <p className="text-sm text-gray-400">
          © 2026 Wanderlust. All rights reserved.
        </p>

        {/* Social icons — white glyphs, subtle hover dim. */}
        <ul className="flex items-center gap-5">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white transition-opacity hover:opacity-70"
              >
                <Icon className="h-5 w-5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
