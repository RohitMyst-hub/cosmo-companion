export default function AboutPage() {

  return (

    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">

      {/* Hero Section */}
      <section
        className="
        relative
        pt-40
        pb-24
        px-6
        md:px-12
        "
      >

        <div className="max-w-6xl mx-auto text-center">

          <div
            className="
            inline-flex
            items-center
            gap-2
            px-5
            py-2
            rounded-full
            border
            border-pink-200/70
            bg-white/70
            text-sm
            text-[#5c3b66]
            mb-8
            "
          >
            ✨ Built for the next generation
          </div>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-black
            leading-none
            tracking-tight
            "
          >
            Astrology Reimagined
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
              For Gen-Z
            </span>
          </h1>

          <p
            className="
            mt-8
            text-lg
            md:text-xl
            text-[#8b6a95]
            max-w-3xl
            mx-auto
            leading-relaxed
            "
          >
            COSMO combines real astrologers, AI-powered predictions,
            compatibility insights, and modern design into one premium
            astrology experience made for today’s generation.
          </p>

        </div>

      </section>

      {/* Mission Cards */}
      <section className="px-6 md:px-12 pb-24">

        <div
          className="
          max-w-6xl
          mx-auto
          grid
          md:grid-cols-3
          gap-6
          "
        >

          {/* Card */}
          <div
            className="
            rounded-3xl
            border
            border-pink-200/70
            bg-white/75
            p-8
            "
          >
            <div className="text-4xl mb-5">
              🔮
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Real Guidance
            </h3>

            <p className="text-[#8b6a95] leading-relaxed">
              Connect with verified astrologers for love, career,
              relationships, money, and life decisions.
            </p>
          </div>

          {/* Card */}
          <div
            className="
            rounded-3xl
            border
            border-pink-200/70
            bg-white/75
            p-8
            "
          >
            <div className="text-4xl mb-5">
              ⚡
            </div>

            <h3 className="text-2xl font-bold mb-4">
              AI + Astrology
            </h3>

            <p className="text-[#8b6a95] leading-relaxed">
              Modern prediction systems combined with ancient astrology
              create faster, smarter, and personalized insights.
            </p>
          </div>

          {/* Card */}
          <div
            className="
            rounded-3xl
            border
            border-pink-200/70
            bg-white/75
            p-8
            "
          >
            <div className="text-4xl mb-5">
              🌌
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Gen-Z Experience
            </h3>

            <p className="text-[#8b6a95] leading-relaxed">
              Designed like a modern social platform — clean, emotional,
              premium, and made for mobile-first users.
            </p>
          </div>

        </div>

      </section>

      {/* Big Section */}
      <section className="px-6 md:px-12 pb-32">

        <div
          className="
          max-w-6xl
          mx-auto
          rounded-[40px]
          border
          border-pink-200/70
          bg-gradient-to-br
          from-purple-500/10
          via-pink-500/5
          to-orange-500/10
          p-10
          md:p-16
          "
        >

          <div className="max-w-3xl">

            <p
              className="
              text-orange-300
              font-semibold
              tracking-wide
              uppercase
              mb-4
              "
            >
              Why COSMO?
            </p>

            <h2
              className="
              text-4xl
              md:text-6xl
              font-black
              leading-tight
              "
            >
              Not Your Typical
              <br />

              Astrology Platform.
            </h2>

            <p
              className="
              mt-8
              text-[#5c3b66]
              text-lg
              leading-relaxed
              "
            >
              Most astrology apps still feel outdated.
              COSMO was built with a completely modern approach —
              blending spirituality, AI, aesthetics, and social interaction
              into a luxury digital experience people genuinely enjoy using.
            </p>

          </div>

        </div>

      </section>

    </main>

  );

}