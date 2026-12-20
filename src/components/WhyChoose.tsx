"use client";

/**
 * WhyChoose — "Why Choose Wanderlust" value-prop section below the Banner.
 *
 * Pale cyan background, centered heading, three white feature cards.
 * Card copy lives in the FEATURES array — edit there to change content.
 */

import Image from "next/image";

/**
 * Three feature cards. Icons are pre-colored teal PNGs in public/images/,
 * so no CSS tinting is needed.
 */
const FEATURES = [
  {
    icon: "/images/ShieldCheck.png",
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: "/images/MapTrifold.png",
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: "/images/Headset.png",
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
] as const;

export default function WhyChoose() {
  return (
    // Pale cyan band from the design; py gives vertical breathing room.
    <section className="bg-[#E6F6F9] px-6 py-20 md:py-24">
      {/* max-w + mx-auto keeps cards from stretching edge-to-edge on wide screens. */}
      <div className="mx-auto max-w-6xl">
        {/* Section header (centered) */}
        <header className="text-center">
          {/* Light Josefin Sans — same display treatment as the Banner h1. */}
          <h2 className="text-4xl font-light text-black md:text-5xl">
            Why Choose Wanderlust
          </h2>
          <p className="mt-3 text-base text-gray-600 md:text-lg">
            Your trusted partner for exceptional travel experiences
          </p>
        </header>

        {/* Feature cards — 1 col mobile, 3 cols from md up. */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => (
            // Sharp corners (no rounded-*) match the design mock.
            <article key={feature.title} className="bg-white p-8 md:p-10">
              {/* alt="" — the card title beside it already names the feature,
                  so a screen reader would otherwise hear it twice. */}
              <Image
                src={feature.icon}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12"
              />
              <h3 className="mt-6 text-2xl font-normal text-black">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-gray-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
