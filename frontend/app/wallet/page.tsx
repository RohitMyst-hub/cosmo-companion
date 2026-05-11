"use client";

import Link from "next/link";
import { useState } from "react";

import {
  addWalletTransaction,
  getWalletBalance,
  getWalletTransactions,
  setWalletBalance,
  type WalletTransaction,
} from "@/lib/wallet";

const topUpAmounts = [99, 199, 499, 999];

export default function WalletPage() {
  const [balance, setBalance] =
    useState(getWalletBalance);
  const [transactions, setTransactions] = useState<
    WalletTransaction[]
  >(getWalletTransactions);

  function addMoney(amount: number) {
    const nextBalance = balance + amount;

    setWalletBalance(nextBalance);
    addWalletTransaction({
      type: "topup",
      title: `Wallet top-up`,
      amount,
    });

    setBalance(nextBalance);
    setTransactions(getWalletTransactions());
  }

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">
      <div className="absolute left-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-purple-500/20 blur-[130px]" />
      <div className="absolute right-[-160px] bottom-[-160px] h-[460px] w-[460px] rounded-full bg-orange-400/15 blur-[120px]" />

      <section className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-10 md:px-10">
        <header className="flex flex-col gap-5 border-b border-pink-200/70 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66]">
              Demo wallet
            </p>

            <h1 className="mt-5 text-4xl font-black sm:text-5xl md:text-7xl">
              Wallet
            </h1>

            <p className="mt-3 max-w-2xl text-[#8b6a95]">
              Add demo balance, review session charges, and keep astrologer chats feeling like a real paid flow.
            </p>
          </div>

          <Link
            href="/astrologers"
            className="rounded-full bg-white px-5 py-3 text-sm font-bold text-black"
          >
            Find Astrologers
          </Link>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-[36px] border border-pink-200/70 bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-orange-400/10 p-8">
            <p className="text-sm uppercase tracking-[0.22em] text-pink-200">
              Available Balance
            </p>

            <h2 className="mt-5 text-5xl font-black sm:text-7xl">
              Rs {balance}
            </h2>

            <p className="mt-5 text-[#5c3b66]">
              This is a simulated wallet for development. No real payment is collected.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {topUpAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => addMoney(amount)}
                  className="rounded-2xl border border-pink-200/70 bg-white px-5 py-4 font-black text-black transition hover:scale-[1.02]"
                >
                  Add Rs {amount}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[36px] border border-pink-200/70 bg-white/75 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[#8b6a95]">
                  Ledger
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  Transactions
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {transactions.length === 0 && (
                <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5 text-[#8b6a95]">
                  No transactions yet. Add demo balance or finish an astrologer session.
                </div>
              )}

              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold">
                        {transaction.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#8b6a95]">
                        {new Date(
                          transaction.createdAt
                        ).toLocaleString()}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-black ${
                        transaction.amount >= 0
                          ? "bg-green-500/15 text-green-300"
                          : "bg-red-500/15 text-red-300"
                      }`}
                    >
                      {transaction.amount >= 0 ? "+" : "-"}Rs{" "}
                      {Math.abs(transaction.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
