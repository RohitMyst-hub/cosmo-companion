"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import { supabase } from "@/lib/supabase";

type AuthMode = "login" | "signup";

const demoProfile = {
  full_name: "Cosmo Explorer",
  birth_date: "2001-08-12",
  birth_time: "21:30",
  birth_place: "Mumbai, India",
  gender: "other",
};

export default function AuthPage() {
  const router = useRouter();

  const [mode, setMode] =
    useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  function getNextPath() {
    const params = new URLSearchParams(
      window.location.search
    );
    const next = params.get("next");

    if (next?.startsWith("/")) {
      return next;
    }

    return null;
  }

  async function routeAfterAuth() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return;
    }

    const { data } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (!data) {
      router.push("/onboarding");
      return;
    }

    router.push(getNextPath() || "/dashboard");
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const credentials = {
        email: email.trim(),
        password,
      };

      const { data, error: authError } =
        mode === "login"
          ? await supabase.auth.signInWithPassword(
              credentials
            )
          : await supabase.auth.signUp(credentials);

      if (authError) {
        setError(authError.message);
        return;
      }

      if (mode === "signup" && !data.session) {
        setMessage(
          "Account created. Check your email to confirm it, then log in."
        );
        return;
      }

      await routeAfterAuth();
    } catch {
      setError(
        "Something went wrong while connecting your account."
      );
    } finally {
      setLoading(false);
    }
  }

  function continueDemo() {
    localStorage.setItem(
      "cosmo_demo_profile",
      JSON.stringify(demoProfile)
    );
    localStorage.setItem("cosmo_demo_mode", "true");

    router.push(getNextPath() || "/dashboard");
  }

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden relative flex items-center justify-center px-6 pb-20 pt-36">
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-pink-500/20 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-200/70 bg-white/70 text-sm text-[#5c3b66] mb-8">
            Astrology for the next generation
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-none tracking-tight">
            Unlock Your
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              Cosmic Identity
            </span>
          </h1>

          <p className="mt-8 text-lg text-[#8b6a95] leading-relaxed max-w-xl">
            Join COSMO to access personalized horoscopes, compatibility insights, AI-powered astrology, and premium spiritual guidance.
          </p>

          <div className="flex flex-wrap gap-8 mt-12">
            <div>
              <h3 className="text-4xl font-black">
                5M+
              </h3>
              <p className="text-[#8b6a95] mt-1">
                Active Users
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black">
                4.9
              </h3>
              <p className="text-[#8b6a95] mt-1">
                App Rating
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black">
                24/7
              </h3>
              <p className="text-[#8b6a95] mt-1">
                Live Astrologers
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="rounded-[40px] border border-pink-200/70 bg-white/75 backdrop-blur-2xl p-8 md:p-10 shadow-[0_20px_80px_rgba(255,79,163,0.18)]">
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-pink-50/80 p-1">
              {(["login", "signup"] as AuthMode[]).map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setMode(item);
                      setError("");
                      setMessage("");
                    }}
                    className={`rounded-xl py-3 font-semibold capitalize transition ${
                      mode === item
                        ? "bg-white text-black"
                        : "text-[#8b6a95] hover:text-[#2f1938]"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <h2 className="text-4xl font-black mt-8 mb-3">
              {mode === "login"
                ? "Welcome Back"
                : "Create Account"}
            </h2>

            <p className="text-[#8b6a95] mb-8">
              {mode === "login"
                ? "Login to continue your cosmic journey."
                : "Sign up and build your personal cosmic profile."}
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
                className="w-full rounded-2xl bg-white/80 border border-pink-200/70 px-5 py-4 outline-none text-[#2f1938] placeholder:text-[#8b6a95] focus:border-purple-500 transition-all"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                required
                minLength={6}
                className="w-full rounded-2xl bg-white/80 border border-pink-200/70 px-5 py-4 outline-none text-[#2f1938] placeholder:text-[#8b6a95] focus:border-purple-500 transition-all"
              />

              {error && (
                <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              {message && (
                <div className="rounded-2xl border border-green-400/30 bg-green-500/10 px-4 py-3 text-sm text-green-200">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-bold text-lg shadow-[0_10px_40px_rgba(168,85,247,0.4)] hover:scale-[1.02] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Connecting..."
                  : mode === "login"
                    ? "Login"
                    : "Create Account"}
              </button>
            </form>

            <div className="flex items-center gap-4 my-8">
              <div className="h-px bg-white/10 flex-1" />
              <span className="text-[#8b6a95] text-sm">
                OR
              </span>
              <div className="h-px bg-white/10 flex-1" />
            </div>

            <button
              type="button"
              onClick={continueDemo}
              className="w-full py-4 rounded-2xl bg-white text-black font-semibold text-lg hover:scale-[1.02] transition-all duration-300"
            >
              Continue as Demo User
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
