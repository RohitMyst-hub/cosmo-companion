"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Kundli() {

  return (

    <section
      id="kundli"
      className="px-6 md:px-12 py-24"
    >

      <div className="
      max-w-7xl
      mx-auto
      rounded-[40px]
      overflow-hidden
      border
      border-pink-200/70
      bg-white/75
      backdrop-blur-2xl
      ">

        <div className="
        grid
        lg:grid-cols-2
        gap-0
        ">

          {/* LEFT */}
          <div className="
          p-6
          sm:p-10
          md:p-16
          ">

            <p className="text-orange-400 font-semibold">
              FREE KUNDLI ✨
            </p>

            <h2 className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-black
            mt-4
            leading-tight
            ">

              Generate Your
              <br />

              Birth Chart
              <br />

              In Seconds 🔮

            </h2>

            <p className="
            text-[#8b6a95]
            text-lg
            mt-6
            leading-relaxed
            max-w-xl
            ">

              Discover your personality, future,
              love life, career path, and hidden cosmic energies
              using AI-powered astrology insights.

            </p>

            {/* Features */}
            <div className="
            grid
            grid-cols-2
            gap-5
            mt-10
            ">

              <div className="
              p-5
              rounded-3xl
              bg-pink-50/70
              border
              border-pink-200/70
              ">

                <h3 className="text-3xl">
                  🌙
                </h3>

                <p className="mt-4 font-semibold">
                  Accurate Kundli
                </p>

              </div>

              <div className="
              p-5
              rounded-3xl
              bg-pink-50/70
              border
              border-pink-200/70
              ">

                <h3 className="text-3xl">
                  💘
                </h3>

                <p className="mt-4 font-semibold">
                  Match Compatibility
                </p>

              </div>

              <div className="
              p-5
              rounded-3xl
              bg-pink-50/70
              border
              border-pink-200/70
              ">

                <h3 className="text-3xl">
                  💼
                </h3>

                <p className="mt-4 font-semibold">
                  Career Insights
                </p>

              </div>

              <div className="
              p-5
              rounded-3xl
              bg-pink-50/70
              border
              border-pink-200/70
              ">

                <h3 className="text-3xl">
                  ✨
                </h3>

                <p className="mt-4 font-semibold">
                  AI Predictions
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="
          bg-gradient-to-br
          from-purple-500/20
          via-pink-500/10
          to-orange-400/10
          p-10
          md:p-16
          flex
          items-center
          ">

            <motion.div
              initial={false}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.6,
              }}

              className="
              w-full
              rounded-[36px]
              bg-white/80
              border
              border-pink-200/70
              p-8
              backdrop-blur-2xl
              "
            >

              <h3 className="
              text-3xl
              font-black
              ">
                Enter Birth Details
              </h3>

              <div className="space-y-5 mt-8">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  bg-pink-50/80
                  border
                  border-pink-200/70
                  outline-none
                  text-[#2f1938]
                  placeholder:text-[#8b6a95]
                  "
                />

                <input
                  type="date"
                  className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  bg-pink-50/80
                  border
                  border-pink-200/70
                  outline-none
                  text-[#2f1938]
                  "
                />

                <input
                  type="time"
                  className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  bg-pink-50/80
                  border
                  border-pink-200/70
                  outline-none
                  text-[#2f1938]
                  "
                />

                <input
                  type="text"
                  placeholder="Birth Place"
                  className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  bg-pink-50/80
                  border
                  border-pink-200/70
                  outline-none
                  text-[#2f1938]
                  placeholder:text-[#8b6a95]
                  "
                />

                <Link href="/kundli" className="
                w-full
                h-14
                rounded-2xl
                bg-gradient-to-r
                from-purple-500
                via-pink-500
                to-orange-400
                font-bold
                text-lg
                hover:scale-[1.02]
                transition-all
                duration-300
                shadow-[0_10px_40px_rgba(168,85,247,0.3)]
                inline-flex
                items-center
                justify-center
                text-white
                ">

                  Generate Kundli ✨

                </Link>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  );
}
