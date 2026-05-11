"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  function joinNewsletter() {
    if (!email.trim()) {
      return;
    }

    localStorage.setItem(
      "cosmo_newsletter_email",
      email.trim()
    );
    setJoined(true);
  }

  return (
    <footer className="relative overflow-hidden border-t border-pink-200/70 px-6 py-8 md:px-20">
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-[-200px] left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-pink-300/30 blur-[180px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h2 className="text-4xl font-black text-[#2f1938]">
              COSMO AI
            </h2>

            <p className="mt-5 leading-relaxed text-[#6d4b79]">
              AI-powered astrology built for the next generation. Discover your cosmic destiny with futuristic spiritual intelligence.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#2f1938]">
              Explore
            </h3>

            <div className="mt-6 space-y-4 text-[#6d4b79]">
              <Link href="/horoscope" className="block transition hover:text-[#2f1938]">
                Horoscope
              </Link>
              <Link href="/kundli" className="block transition hover:text-[#2f1938]">
                Birth Chart
              </Link>
              <Link href="/chat?prompt=Give me a tarot-style reading" className="block transition hover:text-[#2f1938]">
                Tarot Reading
              </Link>
              <Link href="/compatibility" className="block transition hover:text-[#2f1938]">
                Compatibility
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#2f1938]">
              Company
            </h3>

            <div className="mt-6 space-y-4 text-[#6d4b79]">
              <Link href="/about" className="block transition hover:text-[#2f1938]">
                About
              </Link>
              <Link href="/dashboard" className="block transition hover:text-[#2f1938]">
                Careers
              </Link>
              <Link href="/auth" className="block transition hover:text-[#2f1938]">
                Privacy
              </Link>
              <Link href="/auth" className="block transition hover:text-[#2f1938]">
                Terms
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#2f1938]">
              Stay Connected
            </h3>

            <p className="mt-5 text-[#6d4b79]">
              Get daily cosmic insights directly to your inbox.
            </p>

            <div className="mt-6 flex">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className="w-full rounded-l-2xl border border-pink-200/70 bg-white/80 px-5 py-4 text-[#2f1938] outline-none"
              />

              <button
                onClick={joinNewsletter}
                className="rounded-r-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-rose-400 px-6 font-bold text-white transition hover:opacity-95"
              >
                {joined ? "Done" : "Join"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-pink-200/70 pt-8 md:flex-row">
          <p className="text-sm text-[#8b6a95]">
            © 2026 COSMO AI. All rights reserved.
          </p>

          <div className="flex gap-6 text-[#6d4b79]">
            <p className="cursor-pointer transition hover:text-[#2f1938]">
              Instagram
            </p>
            <p className="cursor-pointer transition hover:text-[#2f1938]">
              Twitter
            </p>
            <p className="cursor-pointer transition hover:text-[#2f1938]">
              Discord
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
