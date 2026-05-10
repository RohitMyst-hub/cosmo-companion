"use client";

import dynamic from "next/dynamic";

import CosmicFeed from "@/components/CosmicFeed";
import Astrologers from "@/components/Astrologers";
import HoroscopeStories from "@/components/HoroscopeStories";
import Kundli from "@/components/Kundli";
import WhyCosmo from "@/components/WhyCosmo";
import Testimonials from "@/components/Testimonials";
import MobileApp from "@/components/MobileApp";
import Footer from "@/components/Footer";

/* Dynamic Components */
const Navbar = dynamic(
  () => import("@/components/Navbar"),
  {
    ssr: false,
  }
);

const Hero = dynamic(
  () => import("@/components/Hero"),
  {
    ssr: false,
  }
);

export default function HomePage() {

  return (

    <main
      className="
      relative
      bg-[#0F0F10]
      text-white
      overflow-x-hidden
      "
    >

      {/* GLOBAL TOP GLOW */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[900px]
        h-[500px]
        bg-purple-500/10
        blur-[120px]
        rounded-full
        pointer-events-none
        "
      />

      {/* GLOBAL MID GLOW */}
      <div
        className="
        absolute
        top-[1600px]
        right-[-200px]
        w-[500px]
        h-[500px]
        bg-pink-500/10
        blur-[120px]
        rounded-full
        pointer-events-none
        "
      />

      {/* GLOBAL BOTTOM GLOW */}
      <div
        className="
        absolute
        bottom-[300px]
        left-[-200px]
        w-[500px]
        h-[500px]
        bg-orange-400/10
        blur-[120px]
        rounded-full
        pointer-events-none
        "
      />

      {/* Navbar */}
      <section className="relative z-50">
        <Navbar />
      </section>

      {/* Hero */}
      <section className="relative z-10">
        <Hero />
      </section>

      {/* Feed */}
      <section className="relative z-10">
        <CosmicFeed />
      </section>

      {/* Astrologers */}
      <section className="relative z-10">
        <Astrologers />
      </section>

      {/* Stories */}
      <section className="relative z-10">
        <HoroscopeStories />
      </section>

      {/* Kundli */}
      <section className="relative z-10">
        <Kundli />
      </section>

      {/* Why Cosmo */}
      <section className="relative z-10">
        <WhyCosmo />
      </section>

      {/* Testimonials */}
      <section className="relative z-10">
        <Testimonials />
      </section>

      {/* Mobile App */}
      <section className="relative z-10">
        <MobileApp />
      </section>

      {/* Footer */}
      <section className="relative z-10">
        <Footer />
      </section>

    </main>

  );

}