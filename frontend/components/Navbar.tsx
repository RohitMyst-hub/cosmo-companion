"use client";

/* eslint-disable @next/next/no-html-link-for-pages */

import Link from "next/link";
import { motion } from "framer-motion";
import { useSyncExternalStore } from "react";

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
  const isDemo = useSyncExternalStore(
    subscribeToDemoMode,
    getDemoModeSnapshot,
    getServerDemoModeSnapshot
  );

  const isLoggedIn = Boolean(user) || isDemo;

  return (

    <motion.header
      initial={false}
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
        border-pink-200/70
        bg-white/75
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

            <p className="hidden sm:block text-xs text-[#8b6a95] -mt-1">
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
            text-[#5c3b66]
            hover:text-[#2f1938]
            transition-all
            duration-300
            "
          >
            Astrologers
          </Link>

          <Link
            href="/horoscope"
            className="
            text-[#5c3b66]
            hover:text-[#2f1938]
            transition-all
            duration-300
            "
          >
            Horoscope
          </Link>

          <Link
            href="/compatibility"
            className="
            text-[#5c3b66]
            hover:text-[#2f1938]
            transition-all
            duration-300
            "
          >
            Compatibility
          </Link>

          <Link
            href="/chat"
            className="
            text-[#5c3b66]
            hover:text-[#2f1938]
            transition-all
            duration-300
            "
          >
            AI Chat
          </Link>

          <Link
            href="/kundli"
            className="
            text-[#5c3b66]
            hover:text-[#2f1938]
            transition-all
            duration-300
            "
          >
            Kundli
          </Link>

          <Link
            href="/about"
            className="
            text-[#5c3b66]
            hover:text-[#2f1938]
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
              hidden
              sm:block
              h-12
              w-20
              sm:w-28
              rounded-full
              border
              border-pink-200/70
              bg-pink-100/60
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
                border-pink-200/70
                bg-white/90
                text-[#5c3b66]
                font-semibold
                hover:bg-white
                transition-all
                duration-300
                "
              >
                Wallet
              </Link>

              <Link
                href="/dashboard"
                className="
                hidden
                sm:inline-flex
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
              hidden
              sm:inline-flex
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

          <details className="group relative md:hidden">
            <summary
              className="
              flex
              h-10
              w-10
              cursor-pointer
              list-none
              items-center
              justify-center
              rounded-full
              border
              border-pink-200/70
              bg-pink-100/60
              text-[#5c3b66]
              [&::-webkit-details-marker]:hidden
              "
              aria-label="Toggle navigation"
            >
              <span className="group-open:hidden">☰</span>
              <span className="hidden group-open:inline">X</span>
            </summary>

            <div
              className="
              fixed
              left-4
              right-4
              top-24
              z-[60]
              rounded-3xl
              border
              border-pink-200/70
              bg-white/95
              p-4
              text-sm
              font-semibold
              text-[#5c3b66]
              shadow-[0_20px_80px_rgba(255,79,163,0.22)]
              backdrop-blur-2xl
              "
            >
              <nav className="grid gap-2">
                <a href="/astrologers" className="rounded-2xl bg-pink-100/70 px-4 py-3">Astrologers</a>
                <a href="/horoscope" className="rounded-2xl bg-pink-100/70 px-4 py-3">Horoscope</a>
                <a href="/compatibility" className="rounded-2xl bg-pink-100/70 px-4 py-3">Compatibility</a>
                <a href="/chat" className="rounded-2xl bg-pink-100/70 px-4 py-3">AI Chat</a>
                <a href="/kundli" className="rounded-2xl bg-pink-100/70 px-4 py-3">Kundli</a>
                <a href="/about" className="rounded-2xl bg-pink-100/70 px-4 py-3">About</a>
                {isLoggedIn ? (
                  <>
                    <a href="/dashboard" className="rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 px-4 py-3 text-white">Dashboard</a>
                    <a href="/wallet" className="rounded-2xl bg-pink-100/70 px-4 py-3">Wallet</a>
                  </>
                ) : (
                  <a href="/auth" className="rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 px-4 py-3 text-white">Login</a>
                )}
              </nav>
            </div>
          </details>
        </div>

      </div>

    </motion.header>

  );

}
