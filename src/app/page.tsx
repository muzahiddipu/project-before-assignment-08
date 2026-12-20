/**
 * Home page — assembles the landing page top → bottom:
 * Navbar → Banner → WhyChoose → Testimonials → CallToAction.
 *
 * Section components live in src/components/; src/components/ui/ is
 * only for shared shadcn primitives.
 */

import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    // Flex column so the Banner can flex-grow while later sections
    // stack naturally below the fold.
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Banner />
      <WhyChoose />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
