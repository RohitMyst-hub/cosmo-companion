"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useSyncExternalStore } from "react";

import { useAuth } from "@/providers/auth-provider";

function subscribeToDemoMode(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("focus", onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("focus", onChange);
  };
}

function getDemoModeSnapshot() {
  return localStorage.getItem("cosmo_demo_mode") === "true";
}

function getServerDemoModeSnapshot() {
  return false;
}

export default function Navbar() {
  const { user, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDemo = useSyncExternalStore(
    subscribeToDemoMode,
    getDemoModeSnapshot,
    getServerDemoModeSnapshot
  );

  const isLoggedIn = Boolean(user) || isDemo;

  return (

    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}

      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      px-3
      sm:px-6
      md:px-12
      py-3
      sm:py-5
      "
    >

      <div
        className="
        max-w-7xl
        mx-auto
        flex
        items-center
        justify-between
        rounded-full
        border
        border-white/10
        bg-black/30
        backdrop-blur-2xl
        px-4
        sm:px-6
        py-3
        sm:py-4
        shadow-[0_10px_50px_rgba(0,0,0,0.25)]
        "
      >

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >

          <div
            className="
            w-9
            h-9
            sm:w-11
            sm:h-11
            rounded-2xl
            bg-gradient-to-br
            from-purple-500
            via-pink-500
            to-orange-400
            flex
            items-center
            justify-center
            text-base
            sm:text-xl
            shadow-lg
            "
          >
            🔮
          </div>

          <div>

            <h1 className="text-lg sm:text-2xl font-black tracking-tight">
              COSMO
            </h1>

            <p className="hidden sm:block text-xs text-slate-400 -mt-1">
              astrology for gen-z
            </p>

          </div>

        </Link>

        {/* Nav Links */}
        <nav
          className="
          hidden
          md:flex
          items-center
          gap-10
          text-sm
          font-medium
          "
        >

          <Link
            href="/astrologers"
            className="
            text-slate-300
            hover:text-white
            transition-all
            duration-300
            "
          >
            Astrologers
          </Link>

          <Link
            href="/horoscope"
            className="
            text-slate-300
            hover:text-white
            transition-all
            duration-300
            "
          >
            Horoscope
          </Link>

          <Link
            href="/compatibility"
            className="
            text-slate-300
            hover:text-white
            transition-all
            duration-300
            "
          >
            Compatibility
          </Link>

          <Link
            href="/chat"
            className="
            text-slate-300
            hover:text-white
            transition-all
            duration-300
            "
          >
            AI Chat
          </Link>

          <Link
            href="/kundli"
            className="
            text-slate-300
            hover:text-white
            transition-all
            duration-300
            "
          >
            Kundli
          </Link>

          <Link
            href="/about"
            className="
            text-slate-300
            hover:text-white
            transition-all
            duration-300
            "
          >
            About
          </Link>

        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {loading ? (
            <div
              aria-hidden="true"
              className="
              h-12
              w-20
              sm:w-28
              rounded-full
              border
              border-white/10
              bg-white/5
              "
            />
          ) : isLoggedIn ? (
            <>
              <Link
                href="/wallet"
                className="
                hidden
                sm:inline-flex
                px-5
                py-3
                rounded-full
                border
                border-white/10
                bg-white/5
                text-white
                font-semibold
                hover:bg-white/10
                transition-all
                duration-300
                "
              >
                Wallet
              </Link>

              <Link
                href="/dashboard"
                className="
                px-4
                sm:px-6
                py-2.5
                sm:py-3
                rounded-full
                bg-gradient-to-r
                from-purple-500
                via-pink-500
                to-orange-400
                text-white
                font-semibold
                shadow-[0_10px_40px_rgba(168,85,247,0.4)]
                hover:scale-105
                transition-all
                duration-300
                "
              >
                Dashboard
              </Link>
            </>
          ) : (
            <Link
              href="/auth"
              className="
              px-4
              sm:px-6
              py-2.5
              sm:py-3
              rounded-full
              bg-gradient-to-r
              from-purple-500
              via-pink-500
              to-orange-400
              text-white
              font-semibold
              shadow-[0_10px_40px_rgba(168,85,247,0.4)]
              hover:scale-105
              transition-all
              duration-300
              "
            >
              Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="
            inline-flex
            md:hidden
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/5
            text-white
            "
            aria-label="Toggle navigation"
          >
            {menuOpen ? "X" : "≡"}
          </button>
        </div>

      </div>

      {menuOpen && (
        <div
          className="
          mt-2
          rounded-3xl
          border
          border-white/10
          bg-black/80
          backdrop-blur-2xl
          p-4
          md:hidden
          "
        >
          <div className="grid gap-2 text-sm font-semibold text-slate-200">
            <Link href="/astrologers" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">Astrologers</Link>
            <Link href="/horoscope" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">Horoscope</Link>
            <Link href="/compatibility" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">Compatibility</Link>
            <Link href="/chat" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">AI Chat</Link>
            <Link href="/kundli" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">Kundli</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">About</Link>
            {isLoggedIn && (
              <Link href="/wallet" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white/5 px-4 py-3">Wallet</Link>
            )}
          </div>
        </div>
      )}

    </motion.header>

  );

}
