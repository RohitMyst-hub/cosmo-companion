"use client";

import { motion } from "framer-motion";

import { whyCosmo } from "@/data/whyCosmo";

export default function WhyCosmo() {

  return (

    <section
      className="
      relative
      py-16
      md:py-32
      overflow-hidden
      "
    >

      {/* Glow */}
      <div
        className="
        absolute
        top-[-150px]
        left-[-100px]
        w-[400px]
        h-[400px]
        bg-purple-500/10
        blur-[120px]
        rounded-full
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center">

          <p
            className="
            text-pink-400
            uppercase
            tracking-[0.3em]
            text-sm
            font-bold
            "
          >
            WHY COSMO ✨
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
            Astrology For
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
              This Generation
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
            Built for overthinkers, hopeless romantics,
            emotional chaos, and midnight delusions ✨
          </p>

        </div>

        {/* Cards */}
        <div
          className="
          mt-12
          md:mt-20
          grid
          md:grid-cols-3
          gap-5
          md:gap-8
          "
        >

          {whyCosmo.map((item, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 30,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}

              viewport={{ once: true }}

              className={`
              relative
              overflow-hidden
              rounded-[28px]
              sm:rounded-[36px]
              border
              border-white/10
              bg-gradient-to-br
              ${item.color}
              p-6
              sm:p-8
              `}
            >

              {/* Glow */}
              <div
                className="
                absolute
                top-[-80px]
                right-[-80px]
                w-[180px]
                h-[180px]
                bg-white/10
                blur-[80px]
                rounded-full
                "
              />

              <div className="relative z-10">

                {/* Icon */}
                <div
                  className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-white/10
                  backdrop-blur-xl
                  flex
                  items-center
                  justify-center
                  text-3xl
                  "
                >
                  ✨
                </div>

                {/* Title */}
                <h3
                  className="
                  mt-6
                  text-2xl
                  sm:text-3xl
                  font-black
                  leading-tight
                  "
                >
                  {item.title}
                </h3>

                {/* Text */}
                <p
                  className="
                  mt-4
                  text-slate-200
                  text-base
                  sm:text-lg
                  leading-relaxed
                  "
                >
                  {item.text}
                </p>

                {/* Bottom Tag */}
                <div
                  className="
                  mt-8
                  inline-flex
                  items-center
                  px-4
                  py-2
                  rounded-full
                  bg-white/10
                  backdrop-blur-xl
                  text-sm
                  font-semibold
                  "
                >
                  COSMO ENERGY ✨
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}
