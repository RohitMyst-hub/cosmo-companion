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
    <main className="min-h-screen cosmic-gradient flex items-center justify-center p-8">
      <div className="cosmic-card max-w-xl w-full p-8">
        <h1 className="text-5xl font-bold">
          Your Cosmic Profile ✨
        </h1>

        <p className="text-slate-400 mt-4">
          Help us personalize your spiritual experience.
        </p>

        <div className="space-y-4 mt-8">
          <input
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) =>
              updateField("fullName", e.target.value)
            }
            className="w-full bg-[#141929] border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="date"
            value={form.birthDate}
            onChange={(e) =>
              updateField("birthDate", e.target.value)
            }
            className="w-full bg-[#141929] border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="time"
            value={form.birthTime}
            onChange={(e) =>
              updateField("birthTime", e.target.value)
            }
            className="w-full bg-[#141929] border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            placeholder="Birth Place"
            value={form.birthPlace}
            onChange={(e) =>
              updateField("birthPlace", e.target.value)
            }
            className="w-full bg-[#141929] border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <select
            value={form.gender}
            onChange={(e) =>
              updateField("gender", e.target.value)
            }
            className="w-full bg-[#141929] border border-white/10 rounded-xl px-4 py-3 outline-none"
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
            className="w-full bg-violet-500 hover:bg-violet-400 transition rounded-xl py-3 font-medium mt-4 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Continue ✨
          </button>
        </div>
      </div>
    </main>
  );
}
