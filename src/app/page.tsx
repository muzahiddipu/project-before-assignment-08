/**
 * Home page — assembles the landing page top → bottom:
 * Navbar → Banner → WhyChoose → Testimonials → CallToAction → Footer.
 *
 * Section components live in src/components/; src/components/ui/ is
 * only for shared shadcn primitives.
 */

import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // Flex column so the Banner can flex-grow while later sections
    // stack naturally; Footer's mt-auto pins it to the bottom.
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Banner />
      <WhyChoose />
      <Testimonials />
      <CallToAction />
      <Footer />
    </main>
  );
}
