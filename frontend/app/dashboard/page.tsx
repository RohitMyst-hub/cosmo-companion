"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";

import { featuredAstrologers } from "@/data/featuredAstrologers";
import { horoscopeFeed } from "@/data/horoscopeFeed";
import { supabase } from "@/lib/supabase";
import { getWalletBalance } from "@/lib/wallet";

type Profile = {
  full_name: string;
  birth_date: string;
  birth_time: string;
  birth_place: string;
  gender: string;
};

type CompatibilityResult = {
  id: number;
  resultTitle: string;
  compatibility: number;
  yourSign: string;
  partnerSign: string;
};

type AstrologerSession = {
  id: string | number;
  astrologer: string;
  price: string;
  messages: number;
  endedAt: string;
};

type IconName =
  | "arrow"
  | "calendar"
  | "clock"
  | "heart"
  | "logout"
  | "map"
  | "message"
  | "moon"
  | "sparkles"
  | "star"
  | "user";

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

const quickActions = [
  {
    title: "Ask AI Guide",
    text: "Get quick clarity on love, career, or timing.",
    href: "/chat",
    icon: "message" as IconName,
    color: "from-violet-500 to-pink-500",
  },
  {
    title: "Check Match",
    text: "Run a playful compatibility reading.",
    href: "/compatibility",
    icon: "heart" as IconName,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Open Kundli",
    text: "Review birth details and chart basics.",
    href: "/kundli",
    icon: "star" as IconName,
    color: "from-amber-400 to-orange-500",
  },
  {
    title: "Wallet",
    text: "Top up demo balance for astrologer sessions.",
    href: "/wallet",
    icon: "star" as IconName,
    color: "from-emerald-500 to-teal-500",
  },
];

const recentActivity = [
  {
    title: "Love reading saved",
    detail: "Strong communication window tonight",
    time: "Today",
  },
  {
    title: "Compatibility result",
    detail: "Leo + Scorpio, 91 percent match",
    time: "Yesterday",
  },
  {
    title: "Career prompt",
    detail: "Best day to pitch your idea",
    time: "2 days ago",
  },
];

const savedNotes = [
  "Send the message after you are calm, not when you are proving a point.",
  "Money choices look better after Tuesday afternoon.",
  "Protect your sleep schedule this week. It is affecting your intuition.",
];

function getZodiacFromBirthDate(birthDate?: string) {
  if (!birthDate) {
    return "Leo";
  }

  const date = new Date(birthDate);

  if (Number.isNaN(date.getTime())) {
    return "Leo";
  }

  return zodiacSigns[
    (date.getMonth() + date.getDate()) %
      zodiacSigns.length
  ];
}

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [profile, setProfile] =
    useState<Profile | null>(null);

  const [isDemo, setIsDemo] = useState(false);
  const [compatibilityResults, setCompatibilityResults] =
    useState<CompatibilityResult[]>([]);
  const [astrologerSessions, setAstrologerSessions] =
    useState<AstrologerSession[]>([]);
  const [walletBalance, setWalletBalanceState] =
    useState(0);

  const checkUser = useCallback(
    async () => {
      const demoProfile =
        localStorage.getItem("cosmo_demo_profile");

      if (demoProfile) {
        setProfile(JSON.parse(demoProfile));
        setIsDemo(true);
        setLoading(false);
        return;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth");
        return;
      }

      const { data, error } =
        await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

      if (error || !data) {
        router.push("/onboarding");
        return;
      }

      setProfile(data as Profile);
      setLoading(false);
    },
    [router]
  );

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    checkUser();
  }, [checkUser]);

  useEffect(() => {
    setCompatibilityResults(
      JSON.parse(
        localStorage.getItem(
          "cosmo_compatibility_results"
        ) || "[]"
      )
    );
    setAstrologerSessions(
      JSON.parse(
        localStorage.getItem(
          "cosmo_astrologer_sessions"
        ) || "[]"
      )
    );
    setWalletBalanceState(getWalletBalance());
  }, []);

  const zodiac = useMemo(
    () =>
      getZodiacFromBirthDate(profile?.birth_date),
    [profile?.birth_date]
  );

  const dailyInsight = useMemo(
    () =>
      horoscopeFeed.find((item) =>
        item.sign.includes(zodiac)
      ) ?? horoscopeFeed[0],
    [zodiac]
  );

  async function handleLogout() {
    if (isDemo) {
      localStorage.removeItem("cosmo_demo_profile");
      localStorage.removeItem("cosmo_demo_mode");
      router.push("/auth");
      return;
    }

    await supabase.auth.signOut();

    router.push("/auth");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-transparent text-[#2f1938] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 rounded-full border-2 border-pink-400 border-t-transparent animate-spin" />

          <p className="mt-6 text-[#5c3b66]">
            Preparing your dashboard...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">
      <div className="absolute left-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-purple-500/20 blur-[130px]" />
      <div className="absolute right-[-180px] top-[260px] h-[420px] w-[420px] rounded-full bg-pink-500/15 blur-[120px]" />

      <section className="relative z-10 px-6 pt-32 pb-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          <header className="flex flex-col gap-5 border-b border-pink-200/70 pb-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66]">
                <Icon
                  name="sparkles"
                  className="h-4 w-4 text-pink-300"
                />
                {isDemo
                  ? "Demo cosmic hub"
                  : "Personal cosmic hub"}
              </p>

              <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                Welcome, {profile?.full_name}
              </h1>

              <p className="mt-3 max-w-2xl text-[#8b6a95]">
                Your daily guidance, saved insights, and next best actions are ready.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-pink-200/70 bg-white/70 px-5 text-sm font-semibold text-[#5c3b66] transition hover:bg-white"
            >
              <Icon
                name="logout"
                className="h-4 w-4"
              />
              Logout
            </button>
          </header>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
            <section className="rounded-[32px] border border-pink-200/70 bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-orange-400/10 p-6 md:p-8">
              <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-pink-200">
                    Today for {zodiac}
                  </p>

                  <h2 className="mt-4 text-4xl font-black md:text-6xl">
                    {dailyInsight.mood}
                  </h2>

                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#5c3b66]">
                    {dailyInsight.text} Your best move is to choose one clear intention and act before overthinking takes over.
                  </p>
                </div>

                <div className="grid w-full grid-cols-2 gap-3 md:min-w-[220px]">
                  <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5">
                    <p className="text-sm text-[#8b6a95]">
                      Lucky No.
                    </p>
                    <p className="mt-2 text-4xl font-black">
                      7
                    </p>
                  </div>

                  <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5">
                    <p className="text-sm text-[#8b6a95]">
                      Energy
                    </p>
                    <p className="mt-2 text-4xl font-black">
                      92%
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <aside className="rounded-[32px] border border-pink-200/70 bg-white/75 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-pink-500">
                  <Icon
                    name="user"
                    className="h-8 w-8"
                  />
                </div>

                <div>
                  <p className="text-sm text-[#8b6a95]">
                    Profile status
                  </p>
                  <h2 className="text-2xl font-black">
                    Birth details saved
                  </h2>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <ProfileRow
                  icon="calendar"
                  label="Birth Date"
                  value={profile?.birth_date}
                />
                <ProfileRow
                  icon="clock"
                  label="Birth Time"
                  value={profile?.birth_time}
                />
                <ProfileRow
                  icon="map"
                  label="Birth Place"
                  value={profile?.birth_place}
                />
                <ProfileRow
                  icon="moon"
                  label="Gender"
                  value={profile?.gender}
                />
              </div>
            </aside>
          </div>

          <section className="mt-6 grid gap-4 md:grid-cols-4">
            {quickActions.map((action) => {
              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group rounded-[28px] border border-pink-200/70 bg-white/75 p-6 transition hover:-translate-y-1 hover:bg-white/90"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${action.color}`}
                  >
                    <Icon
                      name={action.icon}
                      className="h-6 w-6"
                    />
                  </div>

                  <h3 className="mt-6 text-2xl font-black">
                    {action.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-relaxed text-[#8b6a95]">
                    {action.text}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pink-200">
                    Open
                    <Icon
                      name="arrow"
                      className="h-4 w-4 transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </section>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-[32px] border border-pink-200/70 bg-white/75 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-[#8b6a95]">
                    Recent
                  </p>
                  <h2 className="mt-2 text-3xl font-black">
                    Activity
                  </h2>
                </div>

                <Link
                  href="/chat"
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black"
                >
                  Continue
                </Link>
              </div>

              <div className="mt-6 space-y-3">
                {compatibilityResults
                  .slice(0, 2)
                  .map((result) => (
                    <div
                      key={result.id}
                      className="rounded-3xl border border-pink-400/20 bg-pink-500/10 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold">
                            {result.resultTitle}
                          </h3>
                          <p className="mt-1 text-sm text-[#8b6a95]">
                            {result.yourSign} + {result.partnerSign}
                          </p>
                        </div>

                        <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-black">
                          {result.compatibility}%
                        </span>
                      </div>
                    </div>
                  ))}

                {astrologerSessions
                  .slice(0, 2)
                  .map((session) => (
                    <div
                      key={session.id}
                      className="rounded-3xl border border-purple-400/20 bg-purple-500/10 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold">
                            Chat with {session.astrologer}
                          </h3>
                          <p className="mt-1 text-sm text-[#8b6a95]">
                            {session.messages} messages · {session.price}
                          </p>
                        </div>

                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-[#5c3b66]">
                          Saved
                        </span>
                      </div>
                    </div>
                  ))}

                {recentActivity.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#8b6a95]">
                          {item.detail}
                        </p>
                      </div>

                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-[#5c3b66]">
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-pink-200/70 bg-white/75 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-[#8b6a95]">
                    Recommended
                  </p>
                  <h2 className="mt-2 text-3xl font-black">
                    Guides for you
                  </h2>
                </div>

                <Link
                  href="/astrologers"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-pink-200"
                >
                  View all
                  <Icon
                    name="arrow"
                    className="h-4 w-4"
                  />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {featuredAstrologers.slice(0, 2).map((astro) => (
                  <div
                    key={astro.id}
                    className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-black">
                          {astro.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#8b6a95]">
                          {astro.skill}
                        </p>
                      </div>

                      <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-300">
                        {astro.online ? "Live" : "Away"}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#5c3b66]">
                      {astro.vibe}
                    </p>

                    <div className="mt-5 flex items-center justify-between text-sm">
                      <span className="text-[#8b6a95]">
                        Rating {astro.rating}
                      </span>
                      <span className="font-bold">
                        {astro.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-6 rounded-[32px] border border-pink-200/70 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-emerald-200">
                  Wallet
                </p>
                <h2 className="mt-2 text-4xl font-black">
                  Rs {walletBalance}
                </h2>
                <p className="mt-2 text-sm text-[#5c3b66]">
                  Used for simulated astrologer session charges.
                </p>
              </div>

              <Link
                href="/wallet"
                className="rounded-full bg-white px-5 py-3 text-center text-sm font-bold text-black"
              >
                Manage Wallet
              </Link>
            </div>
          </section>

          <section className="mt-6 rounded-[32px] border border-pink-200/70 bg-white/75 p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[#8b6a95]">
                  Saved insights
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  Notes to remember
                </h2>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {savedNotes.map((note) => (
                <div
                  key={note}
                  className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5 text-sm leading-relaxed text-[#5c3b66]"
                >
                  {note}
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function ProfileRow({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-3xl border border-pink-200/70 bg-pink-50/70 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
        <Icon
          name={icon}
          className="h-5 w-5 text-pink-200"
        />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-[#8b6a95]">
          {label}
        </p>
        <p className="truncate font-semibold capitalize text-[#2f1938]">
          {value || "Not set"}
        </p>
      </div>
    </div>
  );
}

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="2"
        />
        <path d="M3 10h18" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    heart: (
      <path d="M20.8 8.6c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10a4.8 4.8 0 0 1 8.8-2.7 4.8 4.8 0 0 1 8.8 2.7Z" />
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5" />
        <path d="M15 12H3" />
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      </>
    ),
    map: (
      <>
        <path d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.8 8.8 0 0 1-4-.9L3 20l1.1-4.3a8.2 8.2 0 0 1-.9-4.2 8.4 8.4 0 0 1 8.9-8.1 8.4 8.4 0 0 1 8.9 8.1Z" />
        <path d="M8 10h8" />
        <path d="M8 14h5" />
      </>
    ),
    moon: (
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    ),
    sparkles: (
      <>
        <path d="M12 2l1.5 5L18 9l-4.5 2L12 16l-1.5-5L6 9l4.5-2L12 2Z" />
        <path d="M5 14l.7 2.3L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.7L5 14Z" />
        <path d="M19 15l.5 1.5L21 17l-1.5.5L19 19l-.5-1.5L17 17l1.5-.5L19 15Z" />
      </>
    ),
    star: (
      <path d="m12 2 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1L6.1 20l1.2-6.5L2.5 8.9 9.1 8 12 2Z" />
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
