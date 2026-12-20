"use client";

/**
 * CallToAction — closing "Ready To Start Your Journey?" band.
 *
 * Full-bleed photo + gradient scrim + centered copy + white button.
 * Sits last on the homepage, after Testimonials.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    // overflow-hidden clips the hover zoom; `group` lets the image
    // react to hovering anywhere on the section, not just the image itself.
    <section className="group relative isolate overflow-hidden">
      {/* Background photo — scales slowly on section hover for a subtle,
          premium feel without any JS. */}
      <Image
        src="/images/CTA.png"
        alt="Airplane flying over a tropical island"
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="100vw"
      />

      {/* Gradient scrim: darker at top/bottom, lighter mid-band so the
          plane stays visible behind the headline. */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75"
        aria-hidden
      />

      {/* Content stack — z-10 sits above image + scrim. */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center md:py-36">
        {/* drop-shadow keeps the light heading legible on brighter crops. */}
        <h2 className="text-4xl leading-tight font-light tracking-tight text-white drop-shadow-sm md:text-6xl">
          Ready To Start Your Journey?
        </h2>
        <p className="mt-4 max-w-2xl text-base text-white/90 md:text-lg">
          Join thousands of travelers who have discovered the world with us
        </p>

        {/* Next.js <Link> for client-side routing (faster than a full <a>
            page load). Hover: slight lift + deeper shadow + arrow nudge. */}
        <Link
          href="/destinations"
          className="group mt-10 inline-flex items-center gap-4 bg-white px-10 py-5 text-sm font-semibold tracking-widest text-black uppercase shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30 md:text-base"
        >
          Book Your Trip Today
          <ArrowRight
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5"
            aria-hidden
          />
        </Link>
      </div>
    </section>
  );
}
