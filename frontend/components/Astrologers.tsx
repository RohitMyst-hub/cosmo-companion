"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

import { featuredAstrologers } from "@/data/featuredAstrologers";
import { createAstrologerSlug } from "@/lib/astrologers";

export default function AstrologersPage() {

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    const container = scrollRef.current;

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
          left: 380,
          behavior: "smooth",
        });

      }

    };

    const interval =
      setInterval(scroll, 3500);

    return () => clearInterval(interval);

  }, []);

  return (

    <section
      className="
      relative
      py-16
      md:py-28
      overflow-hidden
      "
    >

      {/* Glow */}
      <div
        className="
        absolute
        top-[-200px]
        left-[-100px]
        w-[400px]
        h-[400px]
        bg-purple-500/10
        blur-[120px]
        rounded-full
        "
      />

      <div className="relative z-10">

        {/* Header */}
        <div
          className="
          flex
          items-center
          justify-between
          px-4
          sm:px-6
          md:px-12
          "
        >

          <div>

            <p
              className="
              text-pink-400
              font-bold
              uppercase
              tracking-[0.3em]
              text-sm
              "
            >
              LIVE COSMIC ADVISORS ✨
            </p>

            <h2
              className="
              mt-4
              text-4xl
              sm:text-5xl
              md:text-7xl
              font-black
              leading-none
              "
            >
              Talk To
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
                Astrologers
              </span>

            </h2>

          </div>

          <Link
            href="/astrologers"
            className="
            hidden
            md:flex
            items-center
            justify-center
            px-7
            py-4
            rounded-full
            border
            border-white/10
            bg-white/5
            text-white
            hover:bg-white/10
            transition-all
            duration-300
            "
          >
            View All
          </Link>

        </div>

        {/* Scroll Cards */}
        <div
          ref={scrollRef}
          className="
          mt-12
          flex
          gap-4
          sm:gap-6
          overflow-x-auto
          scroll-smooth
          px-4
          sm:px-6
          md:px-12
          pb-6
          scrollbar-hide
          "
        >

          {featuredAstrologers.map((astro, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 30,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}

              className={`
              relative
              overflow-hidden
              rounded-[28px]
              sm:rounded-[36px]
              border
              border-white/10
              bg-gradient-to-br
              ${astro.color}
              p-4
              sm:p-5
              min-w-[82vw]
              sm:min-w-[300px]
              md:min-w-[340px]
              flex-shrink-0
              `}
            >

              {/* Glow */}
              <div
                className="
                absolute
                top-[-60px]
                right-[-60px]
                w-[160px]
                h-[160px]
                bg-white/10
                blur-[70px]
                rounded-full
                "
              />

              <div className="relative z-10">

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
                      width={340}
                      height={240}
                      className="
                      w-full
                      h-[220px]
                      sm:h-[240px]
                      object-cover
                      rounded-[28px]
                      "
                    />
                  </Link>

                  {/* Online Badge */}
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
                          ? "bg-green-500 text-white"
                          : "bg-white/10 text-white"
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
                        text-xl
                        sm:text-2xl
                        font-black
                        leading-tight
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
                      font-semibold
                      "
                    >
                      ⭐ {astro.rating}
                    </div>

                  </div>

                  {/* Vibe */}
                  <div
                    className="
                    mt-6
                    rounded-2xl
                    bg-white/10
                    border
                    border-white/10
                    p-4
                    "
                  >

                    <p
                      className="
                      text-sm
                      text-slate-200
                      leading-relaxed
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
                    py-3.5
                    rounded-2xl
                    bg-white
                    text-black
                    font-bold
                    text-center
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                    "
                  >
                    View Profile ✨
                  </Link>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}
