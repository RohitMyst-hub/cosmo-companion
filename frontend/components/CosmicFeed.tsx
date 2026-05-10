"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { horoscopeFeed } from "@/data/horoscopeFeed";

export default function HoroscopePage() {

  const scrollRef = useRef<HTMLDivElement>(null);
  const [sharedSign, setSharedSign] = useState("");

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
          left: 320,
          behavior: "smooth",
        });

      }

    };

    const interval =
      setInterval(scroll, 3500);

    return () => clearInterval(interval);

  }, []);

  async function shareEnergy(item: (typeof horoscopeFeed)[number]) {
    const text = `${item.sign}: ${item.mood}. ${item.text}`;

    if (navigator.share) {
      await navigator.share({
        title: "COSMO Daily Energy",
        text,
      });
      return;
    }

    await navigator.clipboard.writeText(text);
    setSharedSign(item.sign);
  }

  return (

    <main
      className="
      relative
      overflow-hidden
      py-16
      md:py-24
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
        bg-purple-500/20
        blur-[120px]
        rounded-full
        "
      />

      <div
        className="
        absolute
        bottom-[-200px]
        right-[-100px]
        w-[400px]
        h-[400px]
        bg-pink-500/20
        blur-[120px]
        rounded-full
        "
      />

      <div className="relative z-10">

        {/* Header */}
        <div className="text-center px-4 sm:px-6">

          <div
            className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-full
            border
            border-white/10
            bg-white/5
            text-xs
            text-slate-300
            mb-6
            "
          >
            ✨ DAILY COSMIC FEED
          </div>

          <h2
            className="
            text-4xl
            sm:text-5xl
            md:text-7xl
            font-black
            leading-none
            "
          >
            Horoscope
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
              Feed
            </span>

          </h2>

          <p
            className="
            mt-6
            text-slate-400
            text-base
            md:text-lg
            max-w-2xl
            mx-auto
            "
          >
            Emotional chaos, delusions,
            relationship drama, and cosmic energy updates ✨
          </p>

        </div>

        {/* Feed */}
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

          {horoscopeFeed.map((item, index) => (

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
              rounded-[36px]
              border
              border-white/10
              bg-gradient-to-br
              ${item.color}
              p-5
              min-w-[82vw]
              sm:min-w-[290px]
              md:min-w-[340px]
              min-h-[360px]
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

              <div
                className="
                relative
                z-10
                flex
                flex-col
                justify-between
                h-full
                "
              >

                {/* Top */}
                <div>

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
                        text-slate-300
                        text-xs
                        tracking-[0.2em]
                        uppercase
                        "
                      >
                        Todays Energy
                      </p>

                      <h3
                        className="
                        mt-2
                        text-2xl
                        sm:text-3xl
                        font-black
                        "
                      >
                        {item.sign}
                      </h3>

                    </div>

                    <div
                      className="
                      w-12
                      h-12
                      rounded-2xl
                      bg-white/10
                      backdrop-blur-xl
                      flex
                      items-center
                      justify-center
                      text-xl
                      "
                    >
                      ✨
                    </div>

                  </div>

                  {/* Mood */}
                  <h2
                    className="
                    mt-8
                    text-2xl
                    sm:text-3xl
                    font-black
                    leading-tight
                    "
                  >
                    {item.mood}
                  </h2>

                  {/* Text */}
                  <p
                    className="
                    mt-4
                    text-slate-200
                    text-sm
                    sm:text-base
                    leading-relaxed
                    "
                  >
                    {item.text}
                  </p>

                </div>

                {/* Bottom */}
                <div>

                  {/* Fake Engagement */}
                  <div
                    className="
                    flex
                    items-center
                    gap-5
                    text-sm
                    text-slate-200
                    "
                  >

                    <span>
                      ❤️ 24k
                    </span>

                    <span>
                      💬 3k
                    </span>

                    <span>
                      🔁 8k
                    </span>

                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => shareEnergy(item)}
                    className="
                    mt-5
                    w-full
                    py-3
                    rounded-2xl
                    bg-white
                    text-black
                    font-bold
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                    "
                  >
                    {sharedSign === item.sign
                      ? "Copied"
                      : "Share Energy ✨"}
                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </main>

  );

}
