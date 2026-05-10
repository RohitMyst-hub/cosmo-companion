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
    <footer className="relative border-t border-white/10 px-8 md:px-20 py-8 overflow-hidden">

      {/* Background Glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-violet-600/20 blur-[180px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TOP */}
        <div className="grid md:grid-cols-4 gap-8">

          {/* Brand */}
          <div>

            <h2 className="text-4xl font-black text-white">
              COSMO AI 🔮
            </h2>

            <p className="text-slate-400 mt-5 leading-relaxed">
              AI-powered astrology built for the next generation.
              Discover your cosmic destiny with futuristic spiritual intelligence.
            </p>

          </div>

          {/* Explore */}
          <div>

            <h3 className="font-bold text-xl text-white">
              Explore
            </h3>

            <div className="space-y-4 mt-6 text-slate-400">

              <Link href="/horoscope" className="block hover:text-white transition">
                Horoscope
              </Link>

              <Link href="/kundli" className="block hover:text-white transition">
                Birth Chart
              </Link>

              <Link href="/chat?prompt=Give me a tarot-style reading" className="block hover:text-white transition">
                Tarot Reading
              </Link>

              <Link href="/compatibility" className="block hover:text-white transition">
                Compatibility
              </Link>

            </div>

          </div>

          {/* Company */}
          <div>

            <h3 className="font-bold text-xl text-white">
              Company
            </h3>

            <div className="space-y-4 mt-6 text-slate-400">

              <Link href="/about" className="block hover:text-white transition">
                About
              </Link>

              <Link href="/dashboard" className="block hover:text-white transition">
                Careers
              </Link>

              <Link href="/auth" className="block hover:text-white transition">
                Privacy
              </Link>

              <Link href="/auth" className="block hover:text-white transition">
                Terms
              </Link>

            </div>

          </div>

          {/* Newsletter */}
          <div>

            <h3 className="font-bold text-xl text-white">
              Stay Connected
            </h3>

            <p className="text-slate-400 mt-5">
              Get daily cosmic insights directly to your inbox.
            </p>

            <div className="flex mt-6">

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className="w-full bg-white/5 border border-white/10 rounded-l-2xl px-5 py-4 outline-none text-white"
              />

              <button
                onClick={joinNewsletter}
                className="bg-violet-500 hover:bg-violet-400 transition px-6 rounded-r-2xl text-white font-bold"
              >
                {joined ? "Done" : "Join"}
              </button>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-slate-500 text-sm">
            © 2026 COSMO AI. All rights reserved.
          </p>

          <div className="flex gap-6 text-slate-400">

            <p className="hover:text-white transition cursor-pointer">
              Instagram
            </p>

            <p className="hover:text-white transition cursor-pointer">
              Twitter
            </p>

            <p className="hover:text-white transition cursor-pointer">
              Discord
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}
