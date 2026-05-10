"use client";

import { motion } from "framer-motion";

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
      border-white/10
      bg-white/5
      backdrop-blur-2xl
      ">

        <div className="
        grid
        lg:grid-cols-2
        gap-0
        ">

          {/* LEFT */}
          <div className="
          p-10
          md:p-16
          ">

            <p className="text-orange-400 font-semibold">
              FREE KUNDLI ✨
            </p>

            <h2 className="
            text-5xl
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
            text-slate-400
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
              bg-black/20
              border
              border-white/10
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
              bg-black/20
              border
              border-white/10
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
              bg-black/20
              border
              border-white/10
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
              bg-black/20
              border
              border-white/10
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
              initial={{
                opacity: 0,
                y: 40,
              }}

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
              bg-black/30
              border
              border-white/10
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
                  bg-white/5
                  border
                  border-white/10
                  outline-none
                  text-white
                  placeholder:text-slate-500
                  "
                />

                <input
                  type="date"
                  className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                  outline-none
                  text-white
                  "
                />

                <input
                  type="time"
                  className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                  outline-none
                  text-white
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
                  bg-white/5
                  border
                  border-white/10
                  outline-none
                  text-white
                  placeholder:text-slate-500
                  "
                />

                <button className="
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
                ">

                  Generate Kundli ✨

                </button>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  );
}