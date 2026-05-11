"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { supabase } from "@/lib/supabase";

type Profile = {
  full_name: string;
  birth_date: string;
  birth_time: string;
  birth_place: string;
  gender: string;
};

const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];

const houses = [
  "Self and identity",
  "Money and values",
  "Communication",
  "Home and roots",
  "Creativity and romance",
  "Health and routine",
  "Partnerships",
  "Transformation",
  "Travel and learning",
  "Career and status",
  "Community",
  "Spiritual growth",
];

const fallbackProfile: Profile = {
  full_name: "Cosmo Explorer",
  birth_date: "2001-08-12",
  birth_time: "21:30",
  birth_place: "Mumbai, India",
  gender: "other",
};

function getBirthSeed(profile: Profile) {
  const source = `${profile.full_name}${profile.birth_date}${profile.birth_time}${profile.birth_place}`;

  return source
    .split("")
    .reduce(
      (total, char) => total + char.charCodeAt(0),
      0
    );
}

function getZodiac(profile: Profile) {
  return zodiacSigns[
    getBirthSeed(profile) % zodiacSigns.length
  ];
}

function getMoonSign(profile: Profile) {
  return zodiacSigns[
    (getBirthSeed(profile) + 4) % zodiacSigns.length
  ];
}

function getAscendant(profile: Profile) {
  return zodiacSigns[
    (getBirthSeed(profile) + 8) % zodiacSigns.length
  ];
}

async function getCurrentUserWithFallback() {
  try {
    const authResult = await Promise.race([
      supabase.auth.getUser(),
      new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), 1500)
      ),
    ]);

    return authResult?.data.user ?? null;
  } catch {
    return null;
  }
}

export default function KundliPage() {
  const [profile, setProfile] =
    useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  const loadProfile = useCallback(async () => {
    const demoProfile =
      localStorage.getItem("cosmo_demo_profile");

    if (demoProfile) {
      setProfile(JSON.parse(demoProfile));
      setIsDemo(true);
      setLoading(false);
      return;
    }

    const user = await getCurrentUserWithFallback();

    if (!user) {
      setProfile(fallbackProfile);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error || !data) {
      setProfile(fallbackProfile);
      setLoading(false);
      return;
    }

    setProfile(data as Profile);
    setLoading(false);
  }, []);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const chart = useMemo(() => {
    if (!profile) {
      return null;
    }

    const seed = getBirthSeed(profile);

    return {
      sun: getZodiac(profile),
      moon: getMoonSign(profile),
      ascendant: getAscendant(profile),
      luckyNumber: (seed % 9) + 1,
      luckyColor:
        [
          "Violet",
          "Rose",
          "Gold",
          "Teal",
          "Indigo",
          "Amber",
        ][seed % 6],
      strength:
        [
          "Deep intuition",
          "Emotional courage",
          "Magnetic communication",
          "Creative discipline",
          "Healing presence",
          "Strategic patience",
        ][seed % 6],
      focus:
        houses[seed % houses.length],
    };
  }, [profile]);

  if (loading) {
    return (
      <main className="min-h-screen bg-transparent text-[#2f1938] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 rounded-full border-2 border-orange-300 border-t-transparent animate-spin" />
          <p className="mt-6 text-[#5c3b66]">
            Preparing your birth chart...
          </p>
        </div>
      </main>
    );
  }

  if (!profile || !chart) {
    return null;
  }

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">
      <div className="absolute left-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-purple-500/20 blur-[130px]" />
      <div className="absolute right-[-160px] bottom-[-160px] h-[460px] w-[460px] rounded-full bg-orange-400/15 blur-[120px]" />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-8 md:px-10">
        <header className="flex flex-col gap-5 border-b border-pink-200/70 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66]">
              {isDemo || profile === fallbackProfile ? "Sample Kundli" : "Saved Kundli"}
            </p>

            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              {profile.full_name}&apos;s Birth Chart
            </h1>

            <p className="mt-3 max-w-2xl text-[#8b6a95]">
              A personalized snapshot generated from birth details. Edit details to make it yours.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="rounded-full border border-pink-200/70 bg-white/70 px-5 py-3 text-sm font-semibold text-[#5c3b66] transition hover:bg-white"
            >
              Edit Details
            </Link>

            <Link
              href="/chat"
              className="rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02]"
            >
              Ask AI Guide
            </Link>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-[32px] border border-pink-200/70 bg-white/75 p-6">
            <h2 className="text-3xl font-black">
              Birth Details
            </h2>

            <div className="mt-6 space-y-3">
              <Detail
                label="Birth Date"
                value={profile.birth_date}
              />
              <Detail
                label="Birth Time"
                value={profile.birth_time}
              />
              <Detail
                label="Birth Place"
                value={profile.birth_place}
              />
              <Detail
                label="Gender"
                value={profile.gender}
              />
            </div>

            <div className="mt-6 rounded-3xl border border-pink-200/70 bg-gradient-to-br from-purple-500/15 to-orange-400/10 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-orange-200">
                Today&apos;s Focus
              </p>
              <h3 className="mt-3 text-2xl font-black">
                {chart.focus}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c3b66]">
                Give this area a little more attention today. Small decisions here can shift the whole week.
              </p>
            </div>
          </aside>

          <section className="rounded-[32px] border border-pink-200/70 bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-orange-400/10 p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-3">
              <ChartCard
                label="Sun Sign"
                value={chart.sun}
                text="Core identity and visible energy"
              />
              <ChartCard
                label="Moon Sign"
                value={chart.moon}
                text="Emotional instincts and inner needs"
              />
              <ChartCard
                label="Ascendant"
                value={chart.ascendant}
                text="First impression and life approach"
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <ChartCard
                label="Lucky Number"
                value={String(chart.luckyNumber)}
                text="Use it as a focus cue today"
              />
              <ChartCard
                label="Lucky Color"
                value={chart.luckyColor}
                text="A supportive tone for your energy"
              />
              <ChartCard
                label="Main Strength"
                value={chart.strength}
                text="The trait to lean into right now"
              />
            </div>

            <div className="mt-6 rounded-[32px] border border-pink-200/70 bg-pink-50/75 p-6 md:p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-pink-200">
                Kundli Reading
              </p>

              <h2 className="mt-4 text-3xl font-black md:text-4xl">
                Your chart points toward {chart.strength.toLowerCase()}.
              </h2>

              <p className="mt-5 leading-relaxed text-[#5c3b66]">
                With {chart.sun} as the outer expression and {chart.moon} shaping the emotional layer, your best growth comes from balancing instinct with patience. The {chart.ascendant} ascendant gives your path a distinct presence: people may notice your energy before they understand your intentions.
              </p>

              <p className="mt-4 leading-relaxed text-[#5c3b66]">
                This is a lightweight generated reading, not a full astronomical chart engine yet. The important product piece is now connected: your saved profile feeds the Kundli experience and can be edited from onboarding.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-4">
      <p className="text-sm text-[#8b6a95]">
        {label}
      </p>
      <p className="mt-2 font-semibold capitalize text-[#2f1938]">
        {value}
      </p>
    </div>
  );
}

function ChartCard({
  label,
  value,
  text,
}: {
  label: string;
  value: string;
  text: string;
}) {
  return (
    <div className="rounded-[28px] border border-pink-200/70 bg-pink-50/75 p-5">
      <p className="text-sm text-[#8b6a95]">
        {label}
      </p>
      <h3 className="mt-3 text-3xl font-black">
        {value}
      </h3>
      <p className="mt-3 min-h-10 text-sm leading-relaxed text-[#8b6a95]">
        {text}
      </p>
    </div>
  );
}
