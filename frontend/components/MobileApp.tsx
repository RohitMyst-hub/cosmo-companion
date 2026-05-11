"use client";

import { motion } from "framer-motion";

export default function MobileApp() {

  return (

    <section className="px-4 sm:px-6 md:px-12 py-16 md:py-24 overflow-hidden">

      <div className="
      max-w-7xl
      mx-auto
      rounded-[28px]
      sm:rounded-[48px]
      border
      border-pink-200/70
      bg-white/80
      backdrop-blur-2xl
      overflow-hidden
      relative
      ">

        {/* Glow */}
        <div className="
        absolute
        top-[-100px]
        right-[-100px]
        w-[300px]
        h-[300px]
        bg-[#c8b6ff]/35
        blur-[120px]
        rounded-full
        " />

        <div className="
        grid
        lg:grid-cols-2
        gap-0
        items-center
        ">

          {/* LEFT */}
          <div className="
          p-6
          sm:p-10
          md:p-16
          relative
          z-10
          ">

            <p className="text-pink-500 font-semibold">
              MOBILE EXPERIENCE ✨
            </p>

            <h2 className="
            text-4xl
            sm:text-5xl
            md:text-7xl
            font-black
            leading-tight
            mt-5
            tracking-tight
            ">

              Astrology
              <br />

              Designed
              <br />

              For Gen-Z 📱

            </h2>

            <p className="
            text-[#6d4b79]
            text-base
            sm:text-lg
            leading-relaxed
            mt-8
            max-w-xl
            ">

              Swipe through horoscope stories,
              talk with astrologers instantly,
              generate kundli reports,
              and get daily cosmic insights —
              all from your phone.

            </p>

            {/* Features */}
            <div className="
            flex
            flex-wrap
            gap-3
            mt-10
            ">

              {[
                "Live Chat",
                "AI Predictions",
                "Kundli",
                "Tarot",
                "Compatibility",
              ].map((item, index) => (

                <div
                  key={index}
                  className="
                  px-5
                  py-3
                  rounded-full
                  bg-white/75
                  border
                  border-pink-200/70
                  text-sm
                  "
                >
                  {item}
                </div>

              ))}

            </div>

            {/* Buttons */}
            <div className="
            flex
            flex-wrap
            gap-4
            mt-10
            ">

              <button className="
              px-7
              py-4
              rounded-2xl
              bg-white
              border
              border-pink-200/70
              flex
              items-center
              gap-4
              hover:scale-105
              transition-all
              duration-300
              ">

                <div className="text-3xl">
                  🍎
                </div>

                <div className="text-left">

                  <p className="text-xs text-[#8b6a95]">
                    Download on the
                  </p>

                  <h3 className="font-bold">
                    App Store
                  </h3>

                </div>

              </button>

              <button className="
              px-7
              py-4
              rounded-2xl
              bg-white
              border
              border-pink-200/70
              flex
              items-center
              gap-4
              hover:scale-105
              transition-all
              duration-300
              ">

                <div className="text-3xl">
                  ▶️
                </div>

                <div className="text-left">

                  <p className="text-xs text-[#8b6a95]">
                    GET IT ON
                  </p>

                  <h3 className="font-bold">
                    Google Play
                  </h3>

                </div>

              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="
          relative
          flex
          justify-center
          py-10
          sm:py-20
          ">

            {/* Phone */}
            <motion.div
              animate={{
                y: [-20, 20, -20],
                rotate: [-2, 2, -2],
              }}

              transition={{
                duration: 6,
                repeat: Infinity,
              }}

              className="
              w-[260px]
              h-[520px]
              sm:w-[320px]
              sm:h-[650px]
              rounded-[36px]
              sm:rounded-[50px]
              bg-white
              border-[8px]
              sm:border-[10px]
              border-pink-200
              shadow-[0_30px_120px_rgba(168,85,247,0.35)]
              overflow-hidden
              relative
              "
            >

              {/* Top */}
              <div className="
              absolute
              top-0
              left-0
              w-full
              h-20
              sm:h-24
              bg-gradient-to-r
              from-purple-500
              via-pink-500
              to-orange-400
              p-4
              sm:p-6
              ">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-white/70 text-sm">
                      Welcome Back
                    </p>

                    <h3 className="text-xl sm:text-2xl font-black mt-1">
                      Rohit ✨
                    </h3>

                  </div>

                  <div className="
                  w-10
                  h-10
                  sm:w-12
                  sm:h-12
                  rounded-2xl
                  bg-white/20
                  flex
                  items-center
                  justify-center
                  ">
                    🔮
                  </div>

                </div>

              </div>

              {/* Stories */}
              <div className="pt-24 sm:pt-28 px-4 sm:px-5">

                <div className="
                flex
                gap-3
                overflow-hidden
                ">

                  {["♈", "♌", "♏", "♓"].map((emoji, index) => (

                    <div
                      key={index}
                      className="
                      min-w-[56px]
                      h-[96px]
                      sm:min-w-[70px]
                      sm:h-[120px]
                      rounded-[24px]
                      bg-gradient-to-br
                      from-purple-500
                      to-pink-500
                      flex
                      items-center
                      justify-center
                      text-3xl
                      sm:text-4xl
                      "
                    >
                      {emoji}
                    </div>

                  ))}

                </div>

                {/* Chat Card */}
                <div className="
                mt-8
                rounded-[32px]
                bg-white/5
                border
                border-white/10
                p-5
                ">

                  <div className="flex items-center gap-4">

                    <div className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-gradient-to-br
                    from-orange-400
                    to-pink-500
                    flex
                    items-center
                    justify-center
                    text-2xl
                    ">
                      👩
                    </div>

                    <div>

                      <h3 className="font-bold">
                        Priya Sharma
                      </h3>

                      <p className="text-green-400 text-sm">
                        ● Online
                      </p>

                    </div>

                  </div>

                  <div className="
                  mt-5
                  rounded-2xl
                  bg-white/70
                  p-4
                  text-sm
                  leading-relaxed
                  text-[#5c3b66]
                  ">
                    “Your emotional energy is changing positively this week.”
                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  );
}
