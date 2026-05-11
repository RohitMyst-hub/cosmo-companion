"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function OnboardingPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] =
    useState("");

  function updateField(key: string, value: string) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleContinue() {
    setErrorMessage("");

    if (
      !form.fullName ||
      !form.birthDate ||
      !form.birthTime ||
      !form.birthPlace ||
      !form.gender
    ) {
      setErrorMessage(
        "Please complete every field before continuing."
      );
      return;
    }

    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        if (
          localStorage.getItem("cosmo_demo_mode") ===
          "true"
        ) {
          localStorage.setItem(
            "cosmo_demo_profile",
            JSON.stringify({
              full_name: form.fullName,
              birth_date: form.birthDate,
              birth_time: form.birthTime,
              birth_place: form.birthPlace,
              gender: form.gender,
            })
          );

          router.push("/dashboard");
          return;
        }

        router.push("/auth");
        return;
      }

      const { error } = await supabase
        .from("profiles")
        .upsert(
          {
            id: user.id,
            full_name: form.fullName,
            birth_date: form.birthDate,
            birth_time: form.birthTime,
            birth_place: form.birthPlace,
            gender: form.gender,
          },
          {
            onConflict: "id",
          }
        );

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      console.log(err);
      setErrorMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] flex items-center justify-center px-6 pb-20 pt-36">
      <div className="max-w-xl w-full rounded-[40px] border border-pink-200/70 bg-white/75 p-8 shadow-[0_20px_80px_rgba(255,79,163,0.18)] backdrop-blur-2xl">
        <h1 className="text-5xl font-bold">
          Your Cosmic Profile ✨
        </h1>

        <p className="text-[#8b6a95] mt-4">
          Help us personalize your spiritual experience.
        </p>

        <div className="space-y-4 mt-8">
          <input
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) =>
              updateField("fullName", e.target.value)
            }
            className="w-full bg-white/80 border border-pink-200/70 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="date"
            value={form.birthDate}
            onChange={(e) =>
              updateField("birthDate", e.target.value)
            }
            className="w-full bg-white/80 border border-pink-200/70 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="time"
            value={form.birthTime}
            onChange={(e) =>
              updateField("birthTime", e.target.value)
            }
            className="w-full bg-white/80 border border-pink-200/70 rounded-xl px-4 py-3 outline-none"
          />

          <input
            placeholder="Birth Place"
            value={form.birthPlace}
            onChange={(e) =>
              updateField("birthPlace", e.target.value)
            }
            className="w-full bg-white/80 border border-pink-200/70 rounded-xl px-4 py-3 outline-none"
          />

          <select
            value={form.gender}
            onChange={(e) =>
              updateField("gender", e.target.value)
            }
            className="w-full bg-white/80 border border-pink-200/70 rounded-xl px-4 py-3 outline-none"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          {errorMessage && (
            <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {errorMessage}
            </div>
          )}

          <button
            onClick={handleContinue}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white transition rounded-xl py-3 font-medium mt-4 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Continue ✨
          </button>
        </div>
      </div>
    </main>
  );
}
