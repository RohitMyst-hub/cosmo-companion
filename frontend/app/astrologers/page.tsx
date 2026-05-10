"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { astrologers } from "@/data/astrologers";

import { featuredAstrologers }
from "@/data/featuredAstrologers";
import {
  createAstrologerSlug,
  getAstrologerCategory,
} from "@/lib/astrologers";

const filters = [
  "All",
  "Love",
  "Career",
  "Healing",
  "Soulmate",
];

export default function AstrologersPage() {

  const [selectedFilter, setSelectedFilter] =
    useState("All");

  const scrollRef =
    useRef<HTMLDivElement>(null);

  /* Auto Scroll */
  useEffect(() => {

    const container =
      scrollRef.current;

    if (!container) return;

    const scroll = () => {

      if (
        container.scrollLeft +
        container.clientWidth >=
        container.scrollWidth
      ) {

        container.scrollTo({
          left: 0,
          behavior: "smooth",
        });

      } else {

        container.scrollBy({
          left: 340,
          behavior: "smooth",
        });

      }

    };

    const interval =
      setInterval(scroll, 4000);

    return () =>
      clearInterval(interval);

  }, []);

  /* Filters */
  const filteredAstrologers =
    useMemo(() => {

      if (
        selectedFilter === "All"
      ) {

        return astrologers;

      }

      return astrologers.filter(
        astro =>
          getAstrologerCategory(astro.skill) ===
          selectedFilter
      );

    }, [selectedFilter]);

  return (

    <main
      className="
      relative
      min-h-screen
      bg-[#0F0F10]
      text-white
      overflow-x-hidden
      "
    >

      {/* Glow */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[800px]
        h-[400px]
        bg-purple-500/10
        blur-[80px]
        rounded-full
        "
      />

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section
        className="
        relative
        z-10
        pt-40
        px-6
        md:px-12
        "
      >

        <div className="max-w-7xl mx-auto">

          <p
            className="
            text-pink-400
            uppercase
            tracking-[0.3em]
            text-sm
            font-bold
            "
          >
            COSMIC GUIDES ✨
          </p>

          <h1
            className="
            mt-6
            text-6xl
            md:text-8xl
            font-black
            leading-none
            "
          >
            Find Your
            <br />

            <span
              className="
              bg-gradient-to-r
              from-purple-400
              via-pink-400
              to-orange-300
              bg-clip-text
              text-transparent
              "
            >
              Astrologer
            </span>

          </h1>

          <p
            className="
            mt-8
            max-w-2xl
            text-lg
            text-slate-400
            leading-relaxed
            "
          >
            Love, healing,
            soulmates, situationships
            and emotional chaos 😭✨
          </p>

        </div>

      </section>

      {/* Filters */}
      <section
        className="
        relative
        z-10
        mt-16
        px-6
        md:px-12
        "
      >

        <div
          className="
          max-w-7xl
          mx-auto
          flex
          gap-4
          overflow-x-auto
          scrollbar-hide
          pb-4
          "
        >

          {filters.map((item) => (

            <button
              key={item}

              onClick={() =>
                setSelectedFilter(item)
              }

              className={`
              flex-shrink-0
              px-6
              py-3
              rounded-full
              border
              transition-all
              duration-300

              ${
                selectedFilter === item
                  ? `
                    border-pink-500
                    bg-pink-500
                    text-white
                  `
                  : `
                    border-white/10
                    bg-white/5
                    text-slate-300
                  `
              }
              `}
            >
              {item}
            </button>

          ))}

        </div>

      </section>

      {/* Featured Astrologers */}
      <section
        className="
        relative
        z-10
        mt-24
        px-6
        md:px-12
        "
      >

        <div className="max-w-7xl mx-auto">

          <div
            className="
            flex
            items-center
            justify-between
            "
          >

            <div>

              <p
                className="
                text-pink-400
                uppercase
                tracking-[0.3em]
                text-sm
                font-bold
                "
              >
                FEATURED ✨
              </p>

              <h2
                className="
                mt-4
                text-4xl
                md:text-5xl
                font-black
                "
              >
                Trending Astrologers
              </h2>

            </div>

          </div>

          {/* Scroll */}
          <div
            ref={scrollRef}

            className="
            mt-12
            flex
            gap-6
            overflow-x-auto
            scrollbar-hide
            scroll-smooth
            pb-6
            "
          >

            {featuredAstrologers.map(
              (astro) => (

              <div
                key={astro.name}

                className={`
                relative
                overflow-hidden
                rounded-[36px]
                border
                border-white/10
                bg-gradient-to-br
                ${astro.color}
                p-5
                min-w-[320px]
                max-w-[320px]
                flex-shrink-0
                `}
              >

                {/* Image */}
                <div className="relative">

                  <Link
                    href={`/astrologers/${createAstrologerSlug(
                      astro.name
                    )}`}
                  >
                    <Image
                      src={astro.image}
                      alt={astro.name}
                      width={320}
                      height={240}
                      className="
                      w-full
                      h-[240px]
                      object-cover
                      rounded-[28px]
                      "
                    />
                  </Link>

                  {/* Online */}
                  <div
                    className="
                    absolute
                    top-4
                    right-4
                    "
                  >

                    <div
                      className={`
                      px-4
                      py-2
                      rounded-full
                      text-xs
                      font-semibold
                      backdrop-blur-xl

                      ${
                        astro.online
                          ? `
                            bg-green-500
                            text-white
                          `
                          : `
                            bg-black/40
                            text-white
                          `
                      }
                      `}
                    >
                      {astro.online
                        ? "LIVE ✨"
                        : "OFFLINE"}
                    </div>

                  </div>

                </div>

                {/* Content */}
                <div className="mt-6">

                  <div
                    className="
                    flex
                    items-start
                    justify-between
                    gap-4
                    "
                  >

                    <div>

                      <h3
                        className="
                        text-2xl
                        font-black
                        "
                      >
                        {astro.name}
                      </h3>

                      <p
                        className="
                        mt-2
                        text-slate-300
                        text-sm
                        "
                      >
                        {astro.skill}
                      </p>

                    </div>

                    <div
                      className="
                      px-3
                      py-2
                      rounded-2xl
                      bg-white/10
                      text-sm
                      "
                    >
                      ⭐ {astro.rating}
                    </div>

                  </div>

                  {/* Vibe */}
                  <div
                    className="
                    mt-5
                    rounded-2xl
                    bg-white/10
                    p-4
                    "
                  >

                    <p
                      className="
                      text-sm
                      text-slate-200
                      "
                    >
                      {astro.vibe}
                    </p>

                  </div>

                  {/* Bottom */}
                  <div
                    className="
                    mt-6
                    flex
                    items-center
                    justify-between
                    "
                  >

                    <div>

                      <p
                        className="
                        text-slate-400
                        text-xs
                        "
                      >
                        Reviews
                      </p>

                      <h4
                        className="
                        mt-1
                        text-lg
                        font-bold
                        "
                      >
                        {astro.reviews}
                      </h4>

                    </div>

                    <div>

                      <p
                        className="
                        text-slate-400
                        text-xs
                        "
                      >
                        Price
                      </p>

                      <h4
                        className="
                        mt-1
                        text-lg
                        font-bold
                        "
                      >
                        {astro.price}
                      </h4>

                    </div>

                  </div>

                  {/* CTA */}
                  <Link
                    href={`/astrologers/${createAstrologerSlug(
                      astro.name
                    )}`}
                    className="
                    mt-6
                    block
                    w-full
                    py-4
                    rounded-2xl
                    bg-white
                    text-black
                    font-bold
                    text-center
                    "
                  >
                    View Profile ✨
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* All Astrologers */}
      <section
        className="
        relative
        z-10
        py-28
        px-6
        md:px-12
        "
      >

        <div className="max-w-7xl mx-auto">

          <div>

            <p
              className="
              text-pink-400
              uppercase
              tracking-[0.3em]
              text-sm
              font-bold
              "
            >
              ALL ASTROLOGERS ✨
            </p>

            <h2
              className="
              mt-4
              text-5xl
              font-black
              "
            >
              Explore Energy
            </h2>

          </div>

          {/* Grid */}
          <div
            className="
            mt-16
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
            "
          >

            {filteredAstrologers.map(
              (astro, index) => (

              <motion.div
                key={astro.name}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}

                viewport={{
                  once: true,
                }}

                className={`
                relative
                overflow-hidden
                rounded-[36px]
                border
                border-white/10
                bg-gradient-to-br
                ${astro.color}
                p-5
                `}
              >

                {/* Image */}
                <div className="relative">

                  <Link
                    href={`/astrologers/${createAstrologerSlug(
                      astro.name
                    )}`}
                  >
                    <Image
                      src={astro.image}
                      alt={astro.name}
                      width={420}
                      height={260}
                      className="
                      w-full
                      h-[260px]
                      object-cover
                      rounded-[28px]
                      "
                    />
                  </Link>

                  {/* Online */}
                  <div
                    className="
                    absolute
                    top-4
                    right-4
                    "
                  >

                    <div
                      className={`
                      px-4
                      py-2
                      rounded-full
                      text-xs
                      font-semibold
                      backdrop-blur-xl

                      ${
                        astro.online
                          ? `
                            bg-green-500
                            text-white
                          `
                          : `
                            bg-black/40
                            text-white
                          `
                      }
                      `}
                    >
                      {astro.online
                        ? "LIVE ✨"
                        : "OFFLINE"}
                    </div>

                  </div>

                </div>

                {/* Content */}
                <div className="mt-6">

                  <div
                    className="
                    flex
                    items-start
                    justify-between
                    gap-4
                    "
                  >

                    <div>

                      <h3
                        className="
                        text-2xl
                        font-black
                        "
                      >
                        {astro.name}
                      </h3>

                      <p
                        className="
                        mt-2
                        text-slate-300
                        text-sm
                        "
                      >
                        {astro.skill}
                      </p>

                    </div>

                    <div
                      className="
                      px-3
                      py-2
                      rounded-2xl
                      bg-white/10
                      text-sm
                      "
                    >
                      ⭐ {astro.rating}
                    </div>

                  </div>

                  {/* Vibe */}
                  <div
                    className="
                    mt-5
                    rounded-2xl
                    bg-white/10
                    p-4
                    "
                  >

                    <p
                      className="
                      text-sm
                      text-slate-200
                      "
                    >
                      {astro.vibe}
                    </p>

                  </div>

                  {/* Bottom */}
                  <div
                    className="
                    mt-6
                    flex
                    items-center
                    justify-between
                    "
                  >

                    <div>

                      <p
                        className="
                        text-slate-400
                        text-xs
                        "
                      >
                        Reviews
                      </p>

                      <h4
                        className="
                        mt-1
                        text-lg
                        font-bold
                        "
                      >
                        {astro.reviews}
                      </h4>

                    </div>

                    <div>

                      <p
                        className="
                        text-slate-400
                        text-xs
                        "
                      >
                        Price
                      </p>

                      <h4
                        className="
                        mt-1
                        text-lg
                        font-bold
                        "
                      >
                        {astro.price}
                      </h4>

                    </div>

                  </div>

                  {/* CTA */}
                  <Link
                    href={`/astrologers/${createAstrologerSlug(
                      astro.name
                    )}`}
                    className="
                    mt-6
                    block
                    w-full
                    py-4
                    rounded-2xl
                    bg-white
                    text-black
                    font-bold
                    text-center
                    "
                  >
                    View Profile ✨
                  </Link>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* Footer */}
      <Footer />

    </main>

  );

}
