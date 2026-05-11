"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

import { testimonials } from "@/data/testimonials";

export default function Testimonials() {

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
          left: 340,
          behavior: "smooth",
        });

      }

    };

    const interval =
      setInterval(scroll, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <section
      className="
      relative
      py-16
      md:py-32
      overflow-hidden
      "
    >

      {/* Background Glow */}
      <div
        className="
        absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[500px]
        h-[500px]
        bg-pink-300/30
        blur-[90px]
        rounded-full
        "
      />

      <div className="relative z-10">

        {/* Header */}
        <div className="text-center px-4 sm:px-6">

          <p
            className="
            text-pink-400
            uppercase
            tracking-[0.3em]
            text-sm
            font-bold
            "
          >
            REAL PEOPLE ✨
          </p>

          <h2
            className="
            mt-5
            text-4xl
            sm:text-5xl
            md:text-7xl
            font-black
            leading-none
            "
          >
            Emotionally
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
              Affected
            </span>

          </h2>

        </div>

        {/* Scroll Reviews */}
        <div
          ref={scrollRef}
          className="
          relative
          mt-12
          md:mt-24
          flex
          gap-4
          sm:gap-6
          overflow-x-auto
          scroll-smooth
          scrollbar-hide
          px-4
          sm:px-6
          md:px-12
          pb-6
          "
        >

          {testimonials.map((review, index) => (

            <motion.div
              key={index}
              initial={false}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}

              viewport={{ once: true }}

              className={`
              relative
              overflow-hidden
              border
              border-pink-200/70
              bg-white/75
              backdrop-blur-md
              rounded-[24px]
              sm:rounded-[30px]
              p-5
              sm:p-6
              max-w-[340px]
              min-w-[82vw]
              sm:min-w-[320px]
              flex-shrink-0
              shadow-[0_10px_35px_rgba(255,79,163,0.15)]

              ${
                index % 2 === 0
                  ? "rotate-[-2deg]"
                  : "rotate-[2deg]"
              }
              `}
            >

              {/* Tiny Glow */}
              <div
                className="
                absolute
                top-[-40px]
                right-[-40px]
                w-[120px]
                h-[120px]
                bg-pink-200/50
                blur-[60px]
                rounded-full
                "
              />

              <div className="relative z-10">

                {/* Top */}
                <div
                  className="
                  flex
                  items-center
                  gap-3
                  "
                >

                  {/* Avatar */}
                  <div
                    className="
                    w-12
                    h-12
                    rounded-full
                    bg-gradient-to-br
                    from-pink-500
                    via-purple-500
                    to-orange-400
                    flex
                    items-center
                    justify-center
                    text-base
                    sm:text-lg
                    font-bold
                    "
                  >
                    💬
                  </div>

                  <div>

                    <h4 className="font-bold">
                      {review.user}
                    </h4>

                    <p
                      className="
                      text-xs
                      text-[#8b6a95]
                      "
                    >
                      2 mins ago
                    </p>

                  </div>

                </div>

                {/* Message Bubble */}
                <div
                  className="
                  mt-6
                  rounded-2xl
                  bg-white/80
                  border
                  border-pink-200/70
                  p-5
                  "
                >

                  <p
                    className="
                    text-lg
                    leading-relaxed
                    text-[#4a2d57]
                    "
                  >
                    {review.text}
                  </p>

                </div>

                {/* Bottom */}
                <div
                  className="
                  mt-5
                  flex
                  items-center
                  gap-5
                  text-sm
                  text-[#8b6a95]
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

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}
