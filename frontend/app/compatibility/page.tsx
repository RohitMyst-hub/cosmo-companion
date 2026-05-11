"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { questions } from "@/data/questions";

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

const resultTitles = [
  "Chaotic Soulmates",
  "Soft Power Couple",
  "Twin Flame Energy",
  "Magnetic But Moody",
  "Main Character Couple",
  "Healing Each Other",
];

const auraTypes = [
  "Late night talks and emotional honesty",
  "High chemistry with occasional ego clashes",
  "Soft romance, strong attachment, and dramatic timing",
  "Protective energy with a need for clearer boundaries",
  "Playful chaos that works when both people communicate",
  "Slow-burn connection with serious long-term potential",
];

const adviceCards = [
  "Do not test each other. Ask directly.",
  "Give reassurance before the overthinking starts.",
  "Keep the romance playful, but make the expectations clear.",
  "If the energy feels intense, slow down instead of disappearing.",
  "Your best compatibility comes from honesty, not guessing games.",
];

const getRandomQuestions = () =>
  [...questions]
    .sort(() => 0.5 - Math.random())
    .slice(0, 8);

function getSeed(values: string[]) {
  return values
    .join("|")
    .split("")
    .reduce(
      (total, char) => total + char.charCodeAt(0),
      0
    );
}

function getResult({
  answers,
  partnerBirthDate,
  partnerName,
  yourBirthDate,
  yourName,
  yourSign,
  partnerSign,
}: {
  answers: number[];
  partnerBirthDate: string;
  partnerName: string;
  yourBirthDate: string;
  yourName: string;
  yourSign: string;
  partnerSign: string;
}) {
  const seed = getSeed([
    yourName,
    yourSign,
    yourBirthDate,
    partnerName,
    partnerSign,
    partnerBirthDate,
    answers.join("-"),
  ]);

  const answerScore =
    answers.reduce(
      (total, answer, index) =>
        total + (answer + 1) * (index + 3),
      0
    ) % 24;

  const compatibility = Math.min(
    98,
    64 + ((seed + answerScore) % 35)
  );

  const communication = Math.min(
    99,
    55 + ((seed + answers.length * 7) % 42)
  );
  const chemistry = Math.min(
    99,
    60 + ((seed + answerScore * 2) % 38)
  );
  const emotionalSafety = Math.min(
    99,
    52 + ((seed + answerScore * 3) % 44)
  );

  return {
    compatibility,
    communication,
    chemistry,
    emotionalSafety,
    resultTitle:
      resultTitles[seed % resultTitles.length],
    aura:
      auraTypes[(seed + answerScore) % auraTypes.length],
    advice:
      adviceCards[(seed + answers.length) % adviceCards.length],
    risk:
      compatibility > 86
        ? "Intensity can become pressure if you stop communicating."
        : compatibility > 74
          ? "The connection is promising, but mixed signals could create confusion."
          : "This needs patience, clearer expectations, and less emotional guessing.",
    strength:
      chemistry > communication
        ? "Strong attraction and memorable emotional moments."
        : "Better communication potential than most chaotic matches.",
  };
}

export default function CompatibilityPage() {
  const [randomQuestions, setRandomQuestions] =
    useState<typeof questions>(getRandomQuestions);
  const [step, setStep] = useState(1);
  const [yourSign, setYourSign] = useState("Leo");
  const [partnerSign, setPartnerSign] =
    useState("Scorpio");
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [yourBirthDate, setYourBirthDate] =
    useState("");
  const [partnerBirthDate, setPartnerBirthDate] =
    useState("");
  const [currentQuestion, setCurrentQuestion] =
    useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      getResult({
        answers,
        partnerBirthDate,
        partnerName,
        yourBirthDate,
        yourName,
        yourSign,
        partnerSign,
      }),
    [
      answers,
      partnerBirthDate,
      partnerName,
      yourBirthDate,
      yourName,
      partnerSign,
      yourSign,
    ]
  );

  const progress =
    ((currentQuestion + (step > 2 ? 1 : 0)) /
      randomQuestions.length) *
    100;

  function handleAnswer(answerIndex: number) {
    const nextAnswers = [...answers, answerIndex];

    setAnswers(nextAnswers);

    if (currentQuestion + 1 < randomQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      return;
    }

    setStep(3);

    setTimeout(() => {
      setShowResult(true);
      setStep(4);
    }, 1600);
  }

  function restart() {
    setRandomQuestions(getRandomQuestions());
    setStep(1);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setSaved(false);
    setCopied(false);
  }

  function saveResult() {
    const savedResults = JSON.parse(
      localStorage.getItem(
        "cosmo_compatibility_results"
      ) || "[]"
    );

    localStorage.setItem(
      "cosmo_compatibility_results",
      JSON.stringify([
        {
          id: `${yourSign}-${partnerSign}-${answers.join("-")}`,
          resultTitle: result.resultTitle,
          compatibility: result.compatibility,
          yourName: yourName || "You",
          yourSign,
          partnerName: partnerName || "Partner",
          partnerSign,
          aura: result.aura,
          createdAt: new Date().toISOString(),
        },
        ...savedResults,
      ])
    );

    setSaved(true);
  }

  async function copyResult() {
    await navigator.clipboard.writeText(
      `${result.resultTitle}\n${result.compatibility}% Compatibility\n${yourName || "You"} (${yourSign}) + ${partnerName || "Partner"} (${partnerSign})\nAura: ${result.aura}\nAdvice: ${result.advice}`
    );

    setCopied(true);
  }

  function shareWhatsApp() {
    const text =
      `${result.resultTitle}\n\n${result.compatibility}% Compatibility\n${yourName || "You"} (${yourSign}) + ${partnerName || "Partner"} (${partnerSign})\n\nAura: ${result.aura}\n\nGenerated on COSMO`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  function getCardSvg() {
    const clean = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const pair = `${yourName || "You"} + ${
      partnerName || "Partner"
    }`;

    return `
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="1080" height="1920" fill="#0F0F10"/>
        <circle cx="110" cy="120" r="360" fill="#7C3AED" opacity="0.32"/>
        <circle cx="980" cy="350" r="330" fill="#EC4899" opacity="0.24"/>
        <circle cx="620" cy="1770" r="420" fill="#FB923C" opacity="0.22"/>
        <rect x="80" y="130" width="920" height="1660" rx="72" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" stroke-width="3"/>
        <text x="540" y="260" text-anchor="middle" fill="#F9A8D4" font-size="34" font-family="Arial" font-weight="700" letter-spacing="6">COSMO COMPATIBILITY</text>
        <text x="540" y="410" text-anchor="middle" fill="white" font-size="74" font-family="Arial" font-weight="900">${clean(result.resultTitle)}</text>
        <text x="540" y="610" text-anchor="middle" fill="white" font-size="190" font-family="Arial" font-weight="900">${result.compatibility}%</text>
        <text x="540" y="730" text-anchor="middle" fill="#CBD5E1" font-size="48" font-family="Arial" font-weight="700">${clean(pair)}</text>
        <text x="540" y="800" text-anchor="middle" fill="#94A3B8" font-size="34" font-family="Arial">${clean(yourSign)} + ${clean(partnerSign)}</text>
        <rect x="150" y="930" width="780" height="220" rx="44" fill="rgba(255,255,255,0.08)"/>
        <text x="190" y="1015" fill="#F9A8D4" font-size="30" font-family="Arial" font-weight="700">AURA</text>
        <text x="190" y="1095" fill="white" font-size="42" font-family="Arial" font-weight="800">${clean(result.aura).slice(0, 36)}</text>
        <rect x="150" y="1220" width="230" height="170" rx="36" fill="rgba(255,255,255,0.08)"/>
        <text x="265" y="1290" text-anchor="middle" fill="#CBD5E1" font-size="28" font-family="Arial">Chemistry</text>
        <text x="265" y="1360" text-anchor="middle" fill="white" font-size="52" font-family="Arial" font-weight="900">${result.chemistry}%</text>
        <rect x="425" y="1220" width="230" height="170" rx="36" fill="rgba(255,255,255,0.08)"/>
        <text x="540" y="1290" text-anchor="middle" fill="#CBD5E1" font-size="28" font-family="Arial">Communication</text>
        <text x="540" y="1360" text-anchor="middle" fill="white" font-size="52" font-family="Arial" font-weight="900">${result.communication}%</text>
        <rect x="700" y="1220" width="230" height="170" rx="36" fill="rgba(255,255,255,0.08)"/>
        <text x="815" y="1290" text-anchor="middle" fill="#CBD5E1" font-size="28" font-family="Arial">Safety</text>
        <text x="815" y="1360" text-anchor="middle" fill="white" font-size="52" font-family="Arial" font-weight="900">${result.emotionalSafety}%</text>
        <text x="540" y="1580" text-anchor="middle" fill="#E2E8F0" font-size="38" font-family="Arial" font-weight="700">${clean(result.advice).slice(0, 44)}</text>
        <text x="540" y="1690" text-anchor="middle" fill="#94A3B8" font-size="30" font-family="Arial">Generated on COSMO</text>
      </svg>
    `;
  }

  async function createCardBlob() {
    const svg = getCardSvg();
    const svgBlob = new Blob([svg], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);
    const image = new window.Image();

    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = reject;
      image.src = url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const context = canvas.getContext("2d");

    if (!context) {
      URL.revokeObjectURL(url);
      throw new Error("Could not create share card.");
    }

    context.drawImage(image, 0, 0);
    URL.revokeObjectURL(url);

    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Could not export share card."));
        }
      }, "image/png");
    });
  }

  async function downloadCard() {
    const blob = await createCardBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cosmo-${yourSign}-${partnerSign}-compatibility.png`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function shareCard() {
    const blob = await createCardBlob();
    const file = new File(
      [blob],
      `cosmo-${yourSign}-${partnerSign}-compatibility.png`,
      {
        type: "image/png",
      }
    );

    if (
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: "COSMO Compatibility",
        text: "My COSMO compatibility result",
        files: [file],
      });
      return;
    }

    await downloadCard();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent px-6 pb-24 pt-36 text-[#2f1938] md:px-12">
      <div className="absolute left-[-100px] top-[-200px] h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[120px]" />
      <div className="absolute bottom-[-200px] right-[-100px] h-[500px] w-[500px] rounded-full bg-pink-500/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {step !== 4 && (
          <div className="mb-8 rounded-full border border-pink-200/70 bg-white/70 p-2">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 transition-all"
              style={{
                width: `${Math.max(8, progress)}%`,
              }}
            />
          </div>
        )}

        {step === 1 && (
          <motion.section
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="inline-flex rounded-full border border-pink-200/70 bg-white/70 px-5 py-2 text-sm text-[#5c3b66]">
              Cosmic Compatibility
            </p>

            <h1 className="mt-8 text-4xl font-black leading-none sm:text-5xl md:text-7xl">
              Find Your
              <br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-orange-300 bg-clip-text text-transparent">
                Cosmic Match
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg text-[#8b6a95]">
              Add names and birth dates for a more personal reading, then answer a fast emotional pattern quiz.
            </p>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <PersonCard
                birthDate={yourBirthDate}
                label="You"
                name={yourName}
                onBirthDateChange={setYourBirthDate}
                onNameChange={setYourName}
                onSignChange={setYourSign}
                sign={yourSign}
              />
              <PersonCard
                birthDate={partnerBirthDate}
                label="Partner"
                name={partnerName}
                onBirthDateChange={setPartnerBirthDate}
                onNameChange={setPartnerName}
                onSignChange={setPartnerSign}
                sign={partnerSign}
              />
            </div>

            <button
              onClick={() => setStep(2)}
              className="mt-12 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 px-8 py-4 text-lg font-bold text-white shadow-[0_10px_40px_rgba(168,85,247,0.35)] transition hover:scale-105 sm:px-10 sm:py-5 sm:text-xl"
            >
              Start Compatibility Test
            </button>
          </motion.section>
        )}

        {step === 2 && (
          <motion.section
            key={currentQuestion}
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="mb-5 text-[#8b6a95]">
              Question {currentQuestion + 1} / {randomQuestions.length}
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              {randomQuestions[currentQuestion].question}
            </h2>

            <div className="mt-14 space-y-5">
              {randomQuestions[currentQuestion].options.map(
                (option, index) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(index)}
                    className="w-full rounded-3xl border border-pink-200/70 bg-white/75 p-6 text-xl transition hover:scale-[1.02] hover:bg-white/10"
                  >
                    {option}
                  </button>
                )
              )}
            </div>
          </motion.section>
        )}

        {step === 3 && (
          <motion.section
            initial={false}
            animate={{ opacity: 1 }}
            className="flex min-h-[60vh] flex-col items-center justify-center text-center"
          >
            <div className="h-32 w-32 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />

            <h2 className="mt-10 text-5xl font-black">
              Reading Cosmic Energy...
            </h2>

            <p className="mt-5 text-lg text-[#8b6a95]">
              Comparing attraction, communication, and emotional safety.
            </p>
          </motion.section>
        )}

        {step === 4 && showResult && (
          <motion.section
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[40px] border border-pink-200/70 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 p-7 text-center md:p-12"
          >
            <p className="text-[#8b6a95]">
              Compatibility Result
            </p>

            <h1 className="mt-5 text-4xl font-black sm:text-5xl md:text-7xl">
              {result.resultTitle}
            </h1>

            <h2 className="mt-8 text-5xl font-black sm:text-7xl md:text-9xl">
              {result.compatibility}%
            </h2>

            <p className="mt-5 text-2xl text-[#5c3b66]">
              {yourName || "You"} ({yourSign}) +{" "}
              {partnerName || "Partner"} ({partnerSign})
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <ScoreCard
                label="Chemistry"
                value={result.chemistry}
              />
              <ScoreCard
                label="Communication"
                value={result.communication}
              />
              <ScoreCard
                label="Emotional Safety"
                value={result.emotionalSafety}
              />
            </div>

            <div className="mt-10 grid gap-5 text-left md:grid-cols-3">
              <InsightCard
                label="Aura"
                value={result.aura}
              />
              <InsightCard
                label="Strength"
                value={result.strength}
              />
              <InsightCard
                label="Risk"
                value={result.risk}
              />
            </div>

            <div className="mt-8 rounded-[32px] border border-pink-200/70 bg-pink-50/70 p-6 text-left">
              <p className="text-sm uppercase tracking-[0.22em] text-pink-200">
                Best next move
              </p>
              <h3 className="mt-3 text-3xl font-black">
                {result.advice}
              </h3>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                onClick={copyResult}
                className="rounded-full bg-white px-6 py-4 font-semibold text-black transition hover:scale-105"
              >
                {copied ? "Copied" : "Copy Result"}
              </button>

              <button
                onClick={saveResult}
                className="rounded-full bg-purple-500 px-6 py-4 font-semibold text-white transition hover:scale-105"
              >
                {saved ? "Saved" : "Save Result"}
              </button>

              <button
                onClick={shareWhatsApp}
                className="rounded-full bg-green-500 px-6 py-4 font-semibold text-white transition hover:scale-105"
              >
                Share to WhatsApp
              </button>

              <button
                onClick={shareCard}
                className="rounded-full bg-pink-500 px-6 py-4 font-semibold text-white transition hover:scale-105"
              >
                Share Card
              </button>

              <button
                onClick={downloadCard}
                className="rounded-full border border-pink-200/70 bg-white/70 px-6 py-4 font-semibold text-[#5c3b66] transition hover:bg-white"
              >
                Download Story Card
              </button>

              <Link
                href={`/chat?prompt=${encodeURIComponent(
                  `Explain this compatibility result: ${yourSign} and ${partnerSign} got ${result.compatibility}% compatibility. Aura: ${result.aura}. Advice: ${result.advice}.`
                )}`}
                className="rounded-full bg-white px-6 py-4 font-semibold text-black transition hover:scale-105"
              >
                Ask AI
              </Link>

              <Link
                href="/astrologers"
                className="rounded-full border border-pink-200/70 bg-white/70 px-6 py-4 font-semibold text-[#5c3b66] transition hover:bg-white"
              >
                Talk to Astrologer
              </Link>

              <button
                onClick={restart}
                className="rounded-full border border-pink-200/70 bg-white/70 px-6 py-4 font-semibold text-[#5c3b66] transition hover:bg-white"
              >
                Try Again
              </button>
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}

function PersonCard({
  birthDate,
  label,
  name,
  onBirthDateChange,
  onNameChange,
  onSignChange,
  sign,
}: {
  birthDate: string;
  label: string;
  name: string;
  onBirthDateChange: (value: string) => void;
  onNameChange: (value: string) => void;
  onSignChange: (value: string) => void;
  sign: string;
}) {
  return (
    <div className="rounded-[32px] border border-pink-200/70 bg-white/75 p-8 text-left">
      <p className="mb-5 text-[#8b6a95]">
        {label}
      </p>
      <div className="space-y-4">
        <input
          value={name}
          onChange={(event) =>
            onNameChange(event.target.value)
          }
          placeholder={`${label} name`}
          className="w-full rounded-2xl border border-pink-200/70 bg-pink-50/80 px-5 py-4 text-[#2f1938] outline-none placeholder:text-[#8b6a95]"
        />
        <input
          type="date"
          value={birthDate}
          onChange={(event) =>
            onBirthDateChange(event.target.value)
          }
          className="w-full rounded-2xl border border-pink-200/70 bg-pink-50/80 px-5 py-4 text-[#2f1938] outline-none"
        />
      <select
          value={sign}
          onChange={(event) =>
            onSignChange(event.target.value)
          }
        className="w-full rounded-2xl border border-pink-200/70 bg-pink-50/80 px-5 py-5 text-2xl font-bold outline-none"
      >
        {zodiacSigns.map((sign) => (
          <option
            key={sign}
            value={sign}
            className="bg-transparent"
          >
            {sign}
          </option>
        ))}
      </select>
      </div>
    </div>
  );
}

function ScoreCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-6">
      <p className="text-[#8b6a95]">
        {label}
      </p>
      <h3 className="mt-3 text-4xl font-black">
        {value}%
      </h3>
      <div className="mt-4 h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function InsightCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-6">
      <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a95]">
        {label}
      </p>
      <p className="mt-3 leading-relaxed text-[#5c3b66]">
        {value}
      </p>
    </div>
  );
}
