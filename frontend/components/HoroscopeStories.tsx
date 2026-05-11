"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { stories } from "@/data/stories";

export default function HoroscopeStories() {

  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedStory, setSelectedStory] =
    useState<(typeof stories)[number] | null>(null);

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
        bg-pink-300/30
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
              COSMIC CONFESSIONS ✨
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
              Stories You
              <br />
              Shouldnt Ignore
            </h2>

          </div>

          <button
            onClick={() => setSelectedStory(stories[0])}
            className="
            hidden
            md:flex
            items-center
            justify-center
            px-7
            py-4
            rounded-full
            border
            border-pink-200/70
            bg-white/80
            text-[#5c3b66]
            hover:bg-white
            transition-all
            duration-300
            "
          >
            Explore Stories
          </button>

        </div>

        {/* Stories */}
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

          {stories.map((story, index) => (

            <motion.div
              key={index}
              initial={false}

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
              border-pink-200/70
              bg-gradient-to-br
              ${story.color}
              p-5
              sm:p-7
              min-w-[84vw]
              sm:min-w-[320px]
              md:min-w-[380px]
              min-h-[390px]
              flex-shrink-0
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
                bg-pink-100/60
                blur-[80px]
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
                <div
                  className="
                  flex
                  items-center
                  justify-between
                  "
                >

                  <div
                    className="
                    flex
                    items-center
                    gap-3
                    "
                  >

                    <div
                      className="
                      w-12
                      h-12
                      rounded-full
                      bg-white/20
                      backdrop-blur-xl
                      flex
                      items-center
                      justify-center
                      text-xl
                      "
                    >
                      ✨
                    </div>

                    <div>

                      <p className="font-bold">
                        {story.user}
                      </p>

                      <p
                        className="
                        text-xs
                        text-[#6d4b79]
                        "
                      >
                        Anonymous confession
                      </p>

                    </div>

                  </div>

                  <div
                    className="
                    px-4
                    py-2
                    rounded-full
                    bg-white/70
                    backdrop-blur-xl
                    text-xs
                    font-semibold
                    "
                  >
                    LIVE
                  </div>

                </div>

                {/* Content */}
                <div>

                  <div
                    className="
                    inline-flex
                    items-center
                    px-4
                    py-2
                    rounded-full
                    bg-white/70
                    backdrop-blur-xl
                    text-sm
                    font-semibold
                    "
                  >
                    {story.tag}
                  </div>

                  <h3
                    className="
                    mt-6
                    text-3xl
                    sm:text-4xl
                    font-black
                    leading-tight
                    "
                  >
                    {story.title}
                  </h3>

                </div>

                {/* Bottom */}
                <div>

                  {/* Engagement */}
                  <div
                    className="
                    flex
                    items-center
                    gap-5
                    text-sm
                    text-[#4a2d57]
                    "
                  >

                    <span>
                      ❤️ {story.likes}
                    </span>

                    <span>
                      💬 {story.comments}
                    </span>

                  </div>

                  {/* CTA */}
                  <button
                    onClick={() =>
                      setSelectedStory(story)
                    }
                    className="
                    mt-6
                    w-full
                    py-4
                    rounded-2xl
                    bg-white
                    text-black
                    font-bold
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                    "
                  >
                    Read Full Story ✨
                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {selectedStory && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-white/55 px-4 sm:px-6 backdrop-blur-xl">
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] sm:rounded-[36px] border border-pink-200/70 bg-white p-5 sm:p-7 text-[#2f1938] shadow-[0_24px_60px_rgba(255,79,163,0.18)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-pink-300">
                  {selectedStory.tag}
                </p>
                <h3 className="mt-3 text-3xl sm:text-4xl font-black leading-tight">
                  {selectedStory.title}
                </h3>
                <p className="mt-3 text-sm text-[#8b6a95]">
                  Shared anonymously by {selectedStory.user}
                </p>
              </div>

              <button
                onClick={() => setSelectedStory(null)}
                className="rounded-full border border-pink-200/70 bg-pink-100/60 px-4 py-2 text-sm"
              >
                Close
              </button>
            </div>

            <p className="mt-7 leading-relaxed text-[#5c3b66]">
              The signs were there before the message arrived: strange timing, repeated numbers, and that one song showing up everywhere. This confession is a reminder to pay attention to patterns, but also to ask better questions before calling everything destiny.
            </p>

            <p className="mt-4 leading-relaxed text-[#5c3b66]">
              If this sounds familiar, take the reading as a mirror. What are you hoping the universe confirms, and what truth are you avoiding because it would require a decision?
            </p>

            <div className="mt-7 grid gap-3 md:grid-cols-2">
              <button
                onClick={() => setSelectedStory(null)}
                className="rounded-2xl border border-pink-200/70 bg-pink-100/60 px-5 py-4 font-semibold"
              >
                Keep Browsing
              </button>
              <a
                href="/chat?prompt=Help me understand a repeating relationship pattern"
                className="rounded-2xl bg-white px-5 py-4 text-center font-bold text-black"
              >
                Ask AI About This
              </a>
            </div>
          </div>
        </div>
      )}

    </section>

  );

}
