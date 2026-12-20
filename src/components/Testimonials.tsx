"use client";

/**
 * Testimonials — "What Travelers Say" quote carousel below WhyChoose.
 *
 * Shows PAGE_SIZE cards at a time; arrows rotate through TESTIMONIALS
 * with wrap-around. Add more entries to the array and paging just works.
 */

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Brand teal for author names — matches the other homepage sections. */
const BRAND_TEAL = "#4AA8BE";

/** Cards visible per page (design shows 2 side by side). */
const PAGE_SIZE = 2;

/** Quote list. Each item becomes one white card. */
const TESTIMONIALS = [
  {
    quote:
      '"The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable."',
    name: "Michael Chen",
    location: "Singapore",
    photo: "/images/person1.png",
  },
  {
    quote:
      '"Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!"',
    name: "Sarah Johnson",
    location: "New York, USA",
    photo: "/images/person2.png",
  },
] as const;

export default function Testimonials() {
  // Index of the first visible card. Arrows shift it by PAGE_SIZE.
  const [startIndex, setStartIndex] = useState(0);

  // Functional updates (not plain startIndex ± n) so rapid clicks can't
  // use a stale closed-over value. `% total` wraps past the ends.
  const showPrev = () =>
    setStartIndex((current) =>
      (current - PAGE_SIZE + TESTIMONIALS.length) % TESTIMONIALS.length,
    );

  const showNext = () =>
    setStartIndex((current) =>
      (current + PAGE_SIZE) % TESTIMONIALS.length,
    );

  // Build the two visible slots. `% total` also handles the case where
  // the last page is partial (e.g. 5 items → indexes 4 and 0).
  const visibleTestimonials = Array.from({ length: PAGE_SIZE }, (_, i) =>
    TESTIMONIALS[(startIndex + i) % TESTIMONIALS.length],
  );

  return (
    <section className="bg-white px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header: title left, carousel arrows pinned right. */}
        <div className="flex items-start justify-between gap-6">
          <header>
            {/* Left-aligned here (unlike WhyChoose's centered header). */}
            <h2 className="text-4xl font-light text-black md:text-5xl">
              What Travelers Say
            </h2>
            <p className="mt-3 text-base text-gray-600 md:text-lg">
              Real experiences from our happy travelers
            </p>
          </header>

          {/* Circular prev / next controls — always enabled (they wrap). */}
          <div className="mt-2 flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous testimonials"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-gray-300 text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next testimonials"
              className="flex h-14 w-14 items-center justify-between rounded-full border border-gray-300 text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700"
            >
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* Divider between header and cards. */}
        <hr className="mt-8 border-gray-200" />

        {/* Cards: 1 col mobile → 2 cols from md. */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleTestimonials.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between gap-6 border border-gray-200 bg-white p-6 md:p-8"
            >
              {/* Quote row: text flexes, photo is a fixed-width box. */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <blockquote className="flex-1 text-lg leading-snug text-black md:text-xl">
                  {item.quote}
                </blockquote>

                {/* Fixed portrait box; `fill` + object-cover crops
                    without distortion if the source aspect differs. */}
                <div className="relative h-48 w-44 shrink-0 self-center sm:self-start">
                  <Image
                    src={item.photo}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 176px, 176px"
                  />
                </div>
              </div>

              {/* Author: teal name with em-dash, gray location under it. */}
              <footer>
                <p className="text-base" style={{ color: BRAND_TEAL }}>
                  — {item.name}
                </p>
                <p className="mt-1 text-sm text-gray-600">{item.location}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
