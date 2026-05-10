"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Hero() {

  const zodiacData = [

    {
      sign: "Capricorn ♑",
      prediction:
        "A major emotional breakthrough is entering your life this week.",
      compatibility: "92%",
      lucky: "7",
      avatar: "🧙‍♀️",
    },

    {
      sign: "Leo ♌",
      prediction:
        "Your confidence is attracting powerful opportunities today.",
      compatibility: "89%",
      lucky: "3",
      avatar: "🦁",
    },

    {
      sign: "Scorpio ♏",
      prediction:
        "Someone unexpected may completely change your energy soon.",
      compatibility: "95%",
      lucky: "9",
      avatar: "🦂",
    },

    {
      sign: "Pisces ♓",
      prediction:
        "Your intuition is guiding you toward a major life decision.",
      compatibility: "91%",
      lucky: "2",
      avatar: "🐟",
    },

    {
      sign: "Aries ♈",
      prediction:
        "A bold move today could unlock massive future success.",
      compatibility: "87%",
      lucky: "1",
      avatar: "🐏",
    },

  ];

  const [currentZodiac] =
    useState(() =>
      zodiacData[
        Math.floor(Math.random() * zodiacData.length)
      ]
    );

  return (

    <section
      className="
      relative
      min-h-screen
      pt-24
      pb-16
      px-4
      sm:px-6
      md:px-12
      overflow-hidden
      "
    >

      {/* Background Glow */}
      <div
        className="
        absolute
        inset-0
        bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.14),transparent_45%)]
        "
      />

      {/* Purple Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="
        absolute
        top-[-180px]
        left-[-120px]
        w-[320px]
        h-[320px]
        sm:w-[450px]
        sm:h-[450px]
        bg-purple-500/20
        rounded-full
        blur-[140px]
        "
      />

      {/* Orange Glow */}
      <motion.div
        animate={{
          y: [-20, 20, -20],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
        absolute
        bottom-[-220px]
        right-[-120px]
        w-[320px]
        h-[320px]
        sm:w-[450px]
        sm:h-[450px]
        bg-orange-400/10
        rounded-full
        blur-[140px]
        "
      />

      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        grid
        lg:grid-cols-2
        gap-10
        items-center
        "
      >

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-20"
        >

          {/* Tag */}
          <div
            className="
            inline-flex
            items-center
            gap-2
            px-5
            py-3
            rounded-full
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            text-sm
            text-slate-300
            "
          >
            ✨ Trusted by 69 users
          </div>

          {/* Heading */}
          <h1
            className="
            mt-8
            text-4xl
            sm:text-5xl
            md:text-[92px]
            leading-[0.95]
            md:leading-[0.88]
            tracking-tight
            font-black
            "
          >

            Talk To

            <br />

            <span
              className="
              bg-gradient-to-r
              from-violet-400
              via-pink-400
              to-orange-300
              bg-clip-text
              text-transparent
              "
            >
              India&apos;s Most
            </span>

            <br />

            Trusted

            <br />

            Astrologers

          </h1>

          {/* Subtitle */}
          <p
            className="
            mt-8
            max-w-xl
            text-base
            sm:text-lg
            md:text-xl
            text-slate-400
            leading-relaxed
            "
          >

            Chat instantly with verified astrologers for
            love, career, money, marriage, and life guidance —
            designed for the next generation.

          </p>

          {/* CTA */}
          <div
            className="
            flex
            flex-wrap
            gap-4
            mt-10
            "
          >

            <Link
              href="/chat"
              className="
              px-6
              sm:px-8
              py-3.5
              sm:py-4
              rounded-full
              font-bold
              text-white
              bg-gradient-to-r
              from-violet-500
              via-pink-500
              to-orange-400
              shadow-[0_10px_50px_rgba(168,85,247,0.35)]
              hover:scale-105
              transition-all
              duration-300
              inline-flex
              items-center
              justify-center
              "
            >
              Chat Now ✨
            </Link>

            <a
              href="#kundli"
              className="
              px-6
              sm:px-8
              py-3.5
              sm:py-4
              rounded-full
              bg-white/5
              border
              border-white/10
              backdrop-blur-xl
              text-white
              font-semibold
              hover:bg-white/10
              transition-all
              duration-300
              inline-flex
              items-center
              justify-center
              "
            >
              Free Kundli
            </a>

          </div>

          {/* Stats */}
          <div
            className="
            flex
            flex-wrap
            gap-6
            mt-12
            "
          >

            <div>
              <h2 className="text-3xl sm:text-4xl font-black">
                5M+
              </h2>

              <p className="text-slate-400 mt-2">
                Active Users
              </p>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-black">
                4.9★
              </h2>

              <p className="text-slate-400 mt-2">
                App Rating
              </p>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-black">
                24/7
              </h2>

              <p className="text-slate-400 mt-2">
                Live Astrologers
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="
          relative
          flex
          justify-center
          lg:justify-end
          lg:-mt-24
          "
        >

          {/* Main Card */}
          <div
            className="
            relative
            w-full
            max-w-lg
            rounded-[28px]
            sm:rounded-[40px]
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            p-5
            sm:p-8
            shadow-[0_20px_120px_rgba(168,85,247,0.18)]
            "
          >

            {/* Zodiac */}
            <div className="flex items-center gap-4">

              <div
                className="
                w-16
                h-16
                sm:w-20
                sm:h-20
                rounded-3xl
                bg-gradient-to-br
                from-violet-500
                to-pink-500
                flex
                items-center
                justify-center
                text-2xl
                sm:text-3xl
                "
              >
                {currentZodiac.avatar}
              </div>

              <div>

                <h3 className="text-2xl sm:text-3xl font-bold">
                  {currentZodiac.sign}
                </h3>

                <p className="text-green-400 text-base mt-1">
                  ● Online Now
                </p>

              </div>

            </div>

            {/* Prediction */}
            <div
              className="
              mt-6
              rounded-[24px]
              sm:rounded-[32px]
              bg-black/20
              border
              border-white/10
              p-6
              sm:p-8
              relative
              overflow-hidden
              "
            >

              {/* Blur Overlay */}
              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black
                via-black/60
                to-transparent
                z-10
                "
              />

              {/* Prediction Content */}
              <div className="relative">

                <p
                  className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  leading-relaxed
                  text-white
                  blur-[2px]
                  select-none
                  "
                >
                  &quot;{currentZodiac.prediction}&quot;
                </p>

              </div>

              {/* Unlock Button */}
              <div
                className="
                absolute
                bottom-6
                left-1/2
                -translate-x-1/2
                z-20
                "
              >

                <Link
                  href="/auth"
                  className="
                  px-5
                  py-2.5
                  rounded-full
                  bg-gradient-to-r
                  from-violet-500
                  via-pink-500
                  to-orange-400
                  text-white
                  font-semibold
                  shadow-xl
                  hover:scale-105
                  transition-all
                  duration-300
                  whitespace-nowrap
                  "
                >
                  Unlock Full Prediction ✨
                </Link>

              </div>

            </div>

            {/* Stats */}
            <div
              className="
              grid
              grid-cols-2
              gap-3
              sm:gap-5
              mt-6
              "
            >

              <div
                className="
                p-4
                sm:p-6
                rounded-[20px]
                sm:rounded-[28px]
                bg-white/5
                border
                border-white/10
                "
              >

                <p className="text-slate-400 text-sm">
                  Compatibility
                </p>

                <h3 className="text-3xl sm:text-5xl font-black mt-3">
                  {currentZodiac.compatibility}
                </h3>

              </div>

              <div
                className="
                p-4
                sm:p-6
                rounded-[20px]
                sm:rounded-[28px]
                bg-white/5
                border
                border-white/10
                "
              >

                <p className="text-slate-400 text-sm">
                  Lucky Number
                </p>

                <h3 className="text-3xl sm:text-5xl font-black mt-3">
                  {currentZodiac.lucky}
                </h3>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

      {/* Floating Badge */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="
        absolute
        bottom-8
        sm:bottom-52
        left-1/2
        -translate-x-1/2
        bg-white
        text-black
        px-4
        sm:px-6
        py-3
        sm:py-4
        rounded-full
        shadow-2xl
        whitespace-nowrap
        z-20
        "
      >

        <p className="text-xs sm:text-sm font-semibold">
          🔥 6-7 people consulting right now
        </p>

      </motion.div>

    </section>

  );
}
