"use client";

/**
 * Banner — full-bleed hero below the Navbar.
 *
 * Structure: background photo → dark overlay → centered headline + CTAs
 * → search strip pinned to the bottom.
 */

import Image from "next/image";
import { ArrowRight } from "lucide-react";

/** Same brand teal as Navbar — keep in sync on rebrand. */
const BRAND_TEAL = "#4AA8BE";

/**
 * Search-strip fields (label + hint). Static for now — swap `hint`
 * for real inputs when wiring up search state.
 */
const SEARCH_FIELDS = [
  { label: "Location", hint: "Address, City Or Zip" },
  { label: "Date/Duration", hint: "Anytime/3 Days" },
  { label: "Budget", hint: "$0-$3000" },
  { label: "People", hint: "5-10" },
] as const;

export default function Banner() {
  return (
    // relative anchors the absolute background; flex-col + min-h lets the
    // content area grow (flex-1) and the search strip sit at the bottom.
    <section className="relative flex min-h-[85vh] flex-col overflow-hidden">
      {/* Background photo. `fill` needs a relative parent; `priority`
          preloads it because it's the Largest Contentful Paint element. */}
      <Image
        src="/images/Banner.png"
        alt="Aerial view of a coastal bay"
        fill
        className="object-cover"
        priority
      />

      {/* Extra darkening so white text stays readable on bright crops. */}
      <div className="absolute inset-0 bg-black/30" aria-hidden />

      {/* Centered hero copy — flex-1 + justify-center fills remaining space. */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-24 text-center">
        {/* <br /> forces the two-line break from the design. */}
        <h1 className="max-w-4xl text-5xl font-light leading-[1.15] text-white md:text-7xl md:leading-[1.1]">
          Discover Your
          <br />
          Next Adventure
        </h1>

        {/* Slightly transparent white so the h1 stays dominant. */}
        <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl">
          Explore breathtaking destinations and create unforgettable memories
          with our curated travel experiences.
        </p>

        {/* Primary + secondary CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {/* Solid teal button; arrow slides via parent `group` on hover. */}
          <a
            href="/destinations"
            className="group inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-widest text-white uppercase transition-opacity hover:opacity-90"
            style={{ backgroundColor: BRAND_TEAL }}
          >
            Explore Now
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </a>

          {/* Glass button — translucent white + blur over the photo. */}
          <a
            href="/destinations"
            className="inline-flex items-center gap-3 border border-white/40 bg-white/15 px-8 py-4 text-sm font-semibold tracking-widest text-white uppercase backdrop-blur-sm transition-colors hover:bg-white/25"
          >
            View Destination
          </a>
        </div>
      </div>

      {/* Search strip: 4 fields + Search button.
          lg grid uses auto width for the button so fields share the rest. */}
      <div className="relative z-10 bg-black/40 backdrop-blur-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          {SEARCH_FIELDS.map((field, index) => (
            <div
              key={field.label}
              className={
                // border-l only between fields (skip the first) for dividers.
                "border-white/25 px-6 py-4 text-left text-white" +
                (index > 0 ? " border-l" : "")
              }
            >
              <p className="text-lg font-semibold">{field.label}</p>
              <p className="mt-0.5 text-sm text-white/75">{field.hint}</p>
            </div>
          ))}

          {/* self-stretch matches the button height to the field row. */}
          <button
            type="button"
            className="self-stretch px-10 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: BRAND_TEAL }}
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
