"use client";

import {
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  createAstrologerSlug,
  getAstrologerBySlug,
} from "@/lib/astrologers";
import { supabase } from "@/lib/supabase";
import {
  addWalletTransaction,
  getWalletBalance,
  parsePrice,
  setWalletBalance,
} from "@/lib/wallet";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

const promptChips = [
  "What should I focus on today?",
  "Give me love guidance",
  "Career advice for this week",
  "Why do I feel stuck?",
  "What is my energy right now?",
  "Help me understand my relationship",
];

const astrologerPromptChips = [
  "What does my relationship energy say?",
  "Should I wait or move on?",
  "What career timing looks best?",
  "What is blocking my peace?",
  "Give me a direct next step",
];

const starterMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content:
      "Welcome back. Tell me what is on your mind, and I will read the emotional weather around it.",
  },
];

export default function ChatPage() {
  const router = useRouter();

  const [messages, setMessages] =
    useState<Message[]>(starterMessages);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const [guestCount, setGuestCount] = useState(0);
  const [astrologer, setAstrologer] = useState("");
  const [sessionStartedAt, setSessionStartedAt] =
    useState("");
  const [walletBalance, setWalletBalanceState] =
    useState(0);

  const nextId = useRef(2);

  const suggestedFocus = useMemo(
    () =>
      [
        "Love",
        "Career",
        "Money",
        "Healing",
        "Timing",
      ],
    []
  );

  const activeAstrologer = astrologer
    ? getAstrologerBySlug(createAstrologerSlug(astrologer))
    : null;

  const visiblePrompts = activeAstrologer
    ? astrologerPromptChips
    : promptChips;

  useEffect(() => {
    async function prepareChat() {
      const params = new URLSearchParams(
        window.location.search
      );
      const selectedAstrologer =
        params.get("astrologer") || "";
      const prompt = params.get("prompt") || "";
      const demoMode =
        localStorage.getItem("cosmo_demo_mode") ===
        "true";

      const {
        data: { user },
      } = await supabase.auth.getUser();

      const hasAccess = Boolean(user) || demoMode;

      setIsSignedIn(Boolean(user));
      setIsDemo(demoMode);
      setGuestCount(
        Number(localStorage.getItem("cosmo_guest_chats") || 0)
      );
      setAstrologer(selectedAstrologer);
      setSessionStartedAt(new Date().toISOString());
      setWalletBalanceState(getWalletBalance());

      if (selectedAstrologer && !hasAccess) {
        const nextChatPath = `/chat?astrologer=${encodeURIComponent(
          selectedAstrologer
        )}${prompt ? `&prompt=${encodeURIComponent(prompt)}` : ""}`;

        router.push(
          `/auth?next=${encodeURIComponent(nextChatPath)}`
        );
        return;
      }

      const saved = localStorage.getItem(
        hasAccess
          ? "cosmo_saved_chat"
          : "cosmo_guest_chat"
      );

      if (saved) {
        const parsed = JSON.parse(saved) as Message[];
        setMessages(parsed);
        nextId.current =
          Math.max(...parsed.map((message) => message.id)) + 1;
      }

      if (selectedAstrologer) {
        setMessages([
          {
            id: 1,
            role: "assistant",
            content: `You are now connected with ${selectedAstrologer}. Ask about love, career, timing, or the situation you want clarity on.`,
          },
        ]);
        nextId.current = 2;
      }

      if (prompt) {
        setInput(prompt);
      }
    }

    prepareChat();
  }, [router]);

  useEffect(() => {
    const storageKey =
      isSignedIn || isDemo
        ? "cosmo_saved_chat"
        : "cosmo_guest_chat";

    localStorage.setItem(
      storageKey,
      JSON.stringify(messages)
    );
  }, [isDemo, isSignedIn, messages]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();

    if (!trimmed || loading) {
      return;
    }

    if (!isSignedIn && !isDemo && guestCount >= 3) {
      setError(
        "You have used your 3 free AI messages. Login to continue and save your readings."
      );
      return;
    }

    const userMessage: Message = {
      id: nextId.current++,
      role: "user",
      content: trimmed,
    };

    setMessages((current) => [
      ...current,
      userMessage,
    ]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const sessionRate = activeAstrologer
        ? parsePrice(activeAstrologer.price)
        : 0;

      if (
        activeAstrologer &&
        walletBalance < sessionRate
      ) {
        throw new Error(
          "Your wallet balance is too low for this astrologer session. Add demo balance to continue."
        );
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: astrologer
            ? `I am speaking with astrologer ${astrologer}. ${trimmed}`
            : trimmed,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "The reading could not be completed."
        );
      }

      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          content:
            data.message ||
            "I am sensing something, but the message came through unclear. Try asking again with a little more detail.",
        },
      ]);

      if (activeAstrologer && sessionRate > 0) {
        const nextBalance = walletBalance - sessionRate;

        setWalletBalance(nextBalance);
        setWalletBalanceState(nextBalance);
        addWalletTransaction({
          type: "session",
          title: `Chat with ${activeAstrologer.name}`,
          amount: -sessionRate,
        });
      }

      if (!isSignedIn && !isDemo) {
        const updatedCount = guestCount + 1;
        setGuestCount(updatedCount);
        localStorage.setItem(
          "cosmo_guest_chats",
          String(updatedCount)
        );
      }
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Something went wrong while reading your energy."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendMessage(input);
  }

  function endSession() {
    const sessions = JSON.parse(
      localStorage.getItem("cosmo_astrologer_sessions") ||
        "[]"
    );

    localStorage.setItem(
      "cosmo_astrologer_sessions",
      JSON.stringify([
        {
          id: `${sessionStartedAt}-${messages.length}`,
          astrologer,
          price: activeAstrologer?.price || "Demo",
          charge: activeAstrologer
            ? parsePrice(activeAstrologer.price)
            : 0,
          startedAt: sessionStartedAt,
          endedAt: new Date().toISOString(),
          messages: messages.length,
        },
        ...sessions,
      ])
    );

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">
      <div className="absolute left-[-160px] top-[-180px] h-[480px] w-[480px] rounded-full bg-violet-500/20 blur-[130px]" />
      <div className="absolute right-[-180px] bottom-[-160px] h-[440px] w-[440px] rounded-full bg-pink-500/15 blur-[120px]" />

      <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 pt-32 pb-6 md:px-10">
        <header className="flex flex-col gap-5 border-b border-pink-200/70 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66]">
              <Icon name="sparkles" />
              {activeAstrologer
                ? "Astrologer session"
                : "AI astrology guide"}
            </p>

            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              {astrologer
                ? `Chat with ${astrologer}`
                : "Cosmic Chat"}
            </h1>

            <p className="mt-3 max-w-2xl text-[#8b6a95]">
              {isSignedIn || isDemo
                ? "Your readings are saved on this device so you can continue the conversation."
                : `Ask freely for ${Math.max(
                    0,
                    3 - guestCount
                  )} more message${
                    3 - guestCount === 1 ? "" : "s"
                  }. Login to keep chatting and save your data.`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {suggestedFocus.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  setInput((current) =>
                    current
                      ? `${current} ${item.toLowerCase()}`
                      : `Give me guidance about ${item.toLowerCase()}`
                  )
                }
                className="rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66] transition hover:bg-white/10"
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        {activeAstrologer && (
          <section className="mt-6 grid gap-4 rounded-[28px] border border-pink-200/70 bg-gradient-to-r from-purple-500/15 via-pink-500/10 to-orange-400/10 p-5 md:grid-cols-4">
            <SessionMetric
              label="Session"
              value="Active"
            />
            <SessionMetric
              label="Guide"
              value={activeAstrologer.name}
            />
            <SessionMetric
              label="Rate"
              value={activeAstrologer.price}
            />
            <SessionMetric
              label="Wallet"
              value={`Rs ${walletBalance}`}
            />
          </section>
        )}

        <div className="grid flex-1 gap-6 py-6 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="rounded-[32px] border border-pink-200/70 bg-white/75 p-5 md:p-6">
            <h2 className="text-2xl font-black">
              {activeAstrologer
                ? "Ask your astrologer"
                : "Start with a question"}
            </h2>

            <div className="mt-5 space-y-3">
              {visiblePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                  className="group w-full rounded-3xl border border-pink-200/70 bg-pink-50/70 p-4 text-left text-sm leading-relaxed text-[#5c3b66] transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{prompt}</span>
                  <Icon
                    name="arrow"
                    className="mt-3 h-4 w-4 text-pink-200 transition group-hover:translate-x-1"
                  />
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-pink-200/70 bg-gradient-to-br from-purple-500/15 to-pink-500/10 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-pink-200">
                Tip
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5c3b66]">
                {activeAstrologer
                  ? "Paid sessions work best when you ask one clear thing at a time. You can end the session anytime from the chat header."
                  : "Specific questions get better readings. Include the situation, your worry, and what decision you are facing."}
              </p>
            </div>
          </aside>

          <section className="flex min-h-[520px] flex-col rounded-[32px] border border-pink-200/70 bg-white/75 md:min-h-[640px]">
            <div className="flex items-center justify-between border-b border-pink-200/70 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-pink-500 to-orange-400">
                  <Icon
                    name="moon"
                    className="h-6 w-6"
                  />
                </div>

                <div>
                  <h2 className="font-black">
                    {activeAstrologer
                      ? activeAstrologer.name
                      : "Cosmo Guide"}
                  </h2>
                  <p className="text-sm text-green-300">
                    {activeAstrologer
                      ? `${activeAstrologer.price} · Session active`
                      : "Online now"}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                {activeAstrologer && (
                  <button
                    type="button"
                    onClick={endSession}
                    className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#2f1938] transition hover:scale-[1.02]"
                  >
                    End Session
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMessages(starterMessages);
                    setError("");
                  }}
                  className="rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66] transition hover:bg-white/10"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5 scrollbar-hide">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] rounded-[28px] px-5 py-4 text-sm leading-relaxed md:max-w-[72%] md:text-base ${
                      message.role === "user"
                        ? "bg-white text-black"
                        : "border border-pink-200/70 bg-pink-50/75 text-slate-200"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-[28px] border border-pink-200/70 bg-pink-50/75 px-5 py-4 text-sm text-[#5c3b66]">
                    Reading the chart...
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
                  {error}
                  {!isSignedIn && !isDemo && (
                    <Link
                      href="/auth?next=/chat"
                      className="ml-3 font-bold text-white underline"
                    >
                      Login
                    </Link>
                  )}
                  {activeAstrologer && (
                    <Link
                      href="/wallet"
                      className="ml-3 font-bold text-white underline"
                    >
                      Add balance
                    </Link>
                  )}
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-pink-200/70 p-4"
            >
              <div className="flex flex-col gap-3 rounded-[28px] border border-pink-200/70 bg-pink-50/75 p-3 md:flex-row md:items-end">
                <textarea
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  placeholder="Ask what your energy is trying to tell you..."
                  rows={2}
                  className="min-h-[56px] flex-1 resize-none bg-transparent px-3 py-3 text-[#2f1938] outline-none placeholder:text-[#8b6a95]"
                />

                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-orange-400 px-6 font-bold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Send
                  <Icon
                    name="arrow"
                    className="h-4 w-4"
                  />
                </button>
              </div>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}

function SessionMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-4">
      <p className="text-xs text-[#8b6a95]">
        {label}
      </p>
      <h3 className="mt-2 truncate text-xl font-black">
        {value}
      </h3>
    </div>
  );
}

function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: "arrow" | "moon" | "sparkles";
  className?: string;
}) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    moon: (
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    ),
    sparkles: (
      <>
        <path d="M12 2l1.5 5L18 9l-4.5 2L12 16l-1.5-5L6 9l4.5-2L12 2Z" />
        <path d="M5 14l.7 2.3L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.7L5 14Z" />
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
