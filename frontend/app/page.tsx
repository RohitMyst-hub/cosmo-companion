"use client";

import CosmicFeed from "@/components/CosmicFeed";
import Astrologers from "@/components/Astrologers";
import HoroscopeStories from "@/components/HoroscopeStories";
import Kundli from "@/components/Kundli";
import WhyCosmo from "@/components/WhyCosmo";
import Testimonials from "@/components/Testimonials";
import MobileApp from "@/components/MobileApp";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

export default function HomePage() {

  return (

    <main
      className="
      relative
      text-[#2f1938]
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
        bg-pink-300/30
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
        bg-[#c8b6ff]/35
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
        bg-[#7cc8ff]/25
        blur-[120px]
        rounded-full
        pointer-events-none
        "
      />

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
