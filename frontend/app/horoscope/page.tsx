"use client";

import { useState } from "react";

const horoscopeData = [
  {
    sign: "♈",
    name: "Aries",
    mood: "Main Character Energy",
    color: "from-red-500 via-pink-500 to-orange-400",
  },
  {
    sign: "♉",
    name: "Taurus",
    mood: "Soft Luxury Vibes",
    color: "from-emerald-500 via-green-400 to-lime-300",
  },
  {
    sign: "♊",
    name: "Gemini",
    mood: "Chaotic but Iconic",
    color: "from-yellow-400 via-orange-400 to-pink-500",
  },
  {
    sign: "♋",
    name: "Cancer",
    mood: "Emotionally Dangerous",
    color: "from-cyan-400 via-blue-500 to-indigo-600",
  },
  {
    sign: "♌",
    name: "Leo",
    mood: "Born To Be Famous",
    color: "from-orange-400 via-yellow-300 to-pink-500",
  },
  {
    sign: "♍",
    name: "Virgo",
    mood: "Too Perfect To Fail",
    color: "from-lime-400 via-emerald-500 to-green-600",
  },
  {
    sign: "♎",
    name: "Libra",
    mood: "Pretty & Confused",
    color: "from-pink-400 via-fuchsia-500 to-purple-500",
  },
  {
    sign: "♏",
    name: "Scorpio",
    mood: "Red Flag Energy",
    color: "from-red-600 via-rose-500 to-pink-500",
  },
  {
    sign: "♐",
    name: "Sagittarius",
    mood: "Mentally On Vacation",
    color: "from-purple-500 via-violet-500 to-indigo-500",
  },
  {
    sign: "♑",
    name: "Capricorn",
    mood: "Booked & Busy",
    color: "from-neutral-500 via-zinc-400 to-stone-300",
  },
  {
    sign: "♒",
    name: "Aquarius",
    mood: "Too Cool For Reality",
    color: "from-sky-400 via-cyan-400 to-blue-500",
  },
  {
    sign: "♓",
    name: "Pisces",
    mood: "Living In Delulu",
    color: "from-fuchsia-500 via-purple-500 to-violet-600",
  },
];

export default function HoroscopePage() {
  const [selectedSign, setSelectedSign] =
    useState(horoscopeData[4]);

  return (
    <div className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-fuchsia-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-500/20 blur-[120px]" />

      <div className="relative z-10 px-5 pb-10 pt-36 md:px-10 lg:px-16">

        {/* HERO */}
        <div className="max-w-6xl mx-auto text-center">

          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-pink-200/70 bg-white/70 backdrop-blur-xl">
            <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-sm text-[#5c3b66]">
              Cosmic energy updated daily ✨
            </span>
          </div>

          <h1 className="mt-8 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">

            Your{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
              Horoscope
            </span>

            <br />

            But Make It Gen-Z
          </h1>

          <p className="text-[#8b6a95] text-lg md:text-xl mt-8 max-w-2xl mx-auto leading-relaxed">
            Daily cosmic updates, chaotic energy checks,
            relationship vibes and destiny drops —
            all designed for today’s generation.
          </p>

        </div>

        {/* TOP BANNER */}
        <div
          className="
            max-w-6xl
            mx-auto
            mt-16
            rounded-[40px]
            border
            border-pink-200/70
            bg-white/75
            backdrop-blur-2xl
            p-8
            md:p-10
            relative
            overflow-hidden
          "
        >

          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-pink-500/20 blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

            <div>

              <p className="text-fuchsia-400 font-semibold">
                TODAYS ENERGY
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-3 leading-tight">
                Mercury is literally
                <br />
                testing everyone rn 💀
              </h2>

              <p className="text-[#8b6a95] mt-5 max-w-xl leading-relaxed">
                Expect mixed signals, random nostalgia,
                emotional overthinking and accidental texting today.
              </p>

            </div>

            <div
              className="
                w-[160px]
                h-[160px]
                sm:w-[220px]
                sm:h-[220px]
                rounded-full
                bg-gradient-to-br
                from-violet-500
                via-fuchsia-500
                to-orange-400
                blur-0
                flex
                items-center
                justify-center
                text-5xl
                sm:text-7xl
                font-black
                shadow-[0_0_120px_rgba(217,70,239,0.4)]
              "
            >
              ☾
            </div>

          </div>

        </div>

        {/* HOROSCOPE GRID */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {horoscopeData.map((item, index) => (

            <div
              key={index}
              className="
                group
                relative
                rounded-[34px]
                overflow-hidden
                border
                border-pink-200/70
                bg-white/75
                backdrop-blur-2xl
                hover:border-fuchsia-500/40
                transition-all
                duration-500
                hover:-translate-y-2
              "
            >

              {/* TOP */}
              <div
                className={`
                  h-[240px]
                  bg-gradient-to-br
                  ${item.color}
                  relative
                  overflow-hidden
                  flex
                  items-center
                  justify-center
                `}
              >

                <div className="absolute inset-0 bg-black/10" />

                <div
                  className="
                    absolute
                    -top-10
                    -right-10
                    w-40
                    h-40
                    rounded-full
                    bg-white/10
                  "
                />

                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    w-32
                    h-32
                    rounded-full
                    bg-black/10
                  "
                />

                <div className="relative z-10 text-center">

                  <div className="text-6xl sm:text-8xl font-black">
                    {item.sign}
                  </div>

                  <h2 className="text-4xl font-black mt-4">
                    {item.name}
                  </h2>

                </div>

              </div>

              {/* CONTENT */}
              <div className="p-7">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-[#8b6a95] text-sm">
                      Todays Mood
                    </p>

                    <h3 className="text-2xl font-black mt-2">
                      {item.mood}
                    </h3>
                  </div>

                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-white/70
                      border
                      border-pink-200/70
                      flex
                      items-center
                      justify-center
                      text-2xl
                    "
                  >
                    ✨
                  </div>

                </div>

                <p className="text-[#8b6a95] mt-6 leading-relaxed">
                  The universe wants you to stop doubting yourself.
                  Big energy shifts are happening around your relationships,
                  career and emotional decisions today.
                </p>

                {/* BUTTONS */}
                <div className="grid grid-cols-2 gap-4 mt-8">

                  <button
                    onClick={() => setSelectedSign(item)}
                    className="
                      h-14
                      rounded-2xl
                      bg-white/70
                      border
                      border-pink-200/70
                      hover:bg-white/10
                      transition-all
                      font-semibold
                    "
                  >
                    Read More
                  </button>

                  <button
                    onClick={() => setSelectedSign(item)}
                    className="
                      h-14
                      rounded-2xl
                      font-bold
                      bg-gradient-to-r
                      from-violet-500
                      via-fuchsia-500
                      to-orange-400
                      hover:scale-[1.03]
                      transition-all
                      shadow-[0_0_50px_rgba(217,70,239,0.35)]
                    "
                  >
                    Explore ✨
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        <section className="max-w-6xl mx-auto mt-16 rounded-[40px] border border-pink-200/70 bg-white/75 p-8 md:p-10">
          <p className="text-fuchsia-400 font-semibold">
            SELECTED READING
          </p>

          <div className="mt-5 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
            <div
              className={`rounded-[32px] bg-gradient-to-br ${selectedSign.color} p-8 text-center`}
            >
              <div className="text-6xl sm:text-8xl font-black">
                {selectedSign.sign}
              </div>
              <h2 className="mt-4 text-4xl font-black">
                {selectedSign.name}
              </h2>
              <p className="mt-4 text-xl font-bold">
                {selectedSign.mood}
              </p>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-black">
                Today&apos;s full guidance
              </h2>

              <p className="mt-5 leading-relaxed text-[#5c3b66]">
                {selectedSign.name}, today is asking you to stop reacting to every signal and choose one clear priority. Your relationship energy is sensitive, your career energy needs confidence, and your emotional energy improves when you stop checking for proof every five minutes.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <InsightCard
                  label="Love"
                  value="Speak clearly"
                />
                <InsightCard
                  label="Career"
                  value="Move first"
                />
                <InsightCard
                  label="Lucky Color"
                  value="Violet"
                />
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

function InsightCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5">
      <p className="text-sm text-[#8b6a95]">
        {label}
      </p>
      <h3 className="mt-2 text-2xl font-black">
        {value}
      </h3>
    </div>
  );
}
