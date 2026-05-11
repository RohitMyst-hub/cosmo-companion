import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createAstrologerSlug,
  getAllAstrologers,
  getAstrologerBySlug,
  getAstrologerCategory,
} from "@/lib/astrologers";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const reviewSnippets = [
  "The reading felt personal and surprisingly grounded.",
  "Helped me calm down before making a relationship decision.",
  "Clear, warm, and very specific with timing advice.",
];

const sessionTopics = [
  "Love clarity",
  "Career timing",
  "Breakup healing",
  "Compatibility",
  "Family pressure",
  "Money decisions",
];

export function generateStaticParams() {
  return getAllAstrologers().map((astrologer) => ({
    slug: createAstrologerSlug(astrologer.name),
  }));
}

export default async function AstrologerDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const astrologer = getAstrologerBySlug(slug);

  if (!astrologer) {
    notFound();
  }

  const category = getAstrologerCategory(astrologer.skill);
  const chatPath = `/chat?astrologer=${encodeURIComponent(
    astrologer.name
  )}`;

  return (
    <main className="min-h-screen bg-transparent text-[#2f1938] overflow-hidden">
      <div className="absolute left-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-purple-500/20 blur-[130px]" />
      <div className="absolute right-[-160px] bottom-[-160px] h-[460px] w-[460px] rounded-full bg-pink-500/15 blur-[120px]" />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-8 md:px-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/astrologers"
            className="rounded-full border border-pink-200/70 bg-white/70 px-5 py-3 text-sm font-semibold text-[#5c3b66] transition hover:bg-white/10"
          >
            Back to Astrologers
          </Link>

          <Link
            href={chatPath}
            className="rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02]"
          >
            Start Chat
          </Link>
        </div>

        <section className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <aside
            className={`rounded-[40px] border border-pink-200/70 bg-gradient-to-br ${astrologer.color} p-5`}
          >
            <Image
              src={astrologer.image}
              alt={astrologer.name}
              width={720}
              height={820}
              priority
              className="h-[360px] w-full rounded-[32px] object-cover sm:h-[520px]"
            />

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Metric
                label="Rating"
                value={astrologer.rating}
              />
              <Metric
                label="Reviews"
                value={astrologer.reviews}
              />
              <Metric
                label="Price"
                value={astrologer.price}
              />
              <Metric
                label="Status"
                value={astrologer.online ? "Live" : "Away"}
              />
            </div>
          </aside>

          <section className="rounded-[40px] border border-pink-200/70 bg-white/75 p-6 md:p-8">
            <p className="inline-flex rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-pink-200">
              {category} Specialist
            </p>

            <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
              {astrologer.name}
            </h1>

            <p className="mt-4 text-xl text-[#5c3b66]">
              {astrologer.skill}
            </p>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#8b6a95]">
              {astrologer.vibe}. Start with one clear question and this session will help you turn emotional noise into a calmer next step.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <InfoCard
                title="Wait Time"
                text={astrologer.online ? "Under 2 min" : "Usually 15 min"}
              />
              <InfoCard
                title="Session Type"
                text="Private chat"
              />
              <InfoCard
                title="Best For"
                text={category}
              />
            </div>

            <div className="mt-8 rounded-[32px] border border-pink-200/70 bg-pink-50/70 p-6">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-[#8b6a95]">
                    Session preview
                  </p>
                  <h2 className="mt-3 text-3xl font-black">
                    What can you ask?
                  </h2>
                </div>

                <Link
                  href={chatPath}
                  className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 px-6 py-4 text-center font-bold text-white"
                >
                  Start Chat
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {sessionTopics.map((topic) => (
                  <Link
                    key={topic}
                    href={`${chatPath}&prompt=${encodeURIComponent(
                      `I want guidance about ${topic.toLowerCase()}`
                    )}`}
                    className="rounded-full border border-pink-200/70 bg-white/70 px-4 py-2 text-sm text-[#5c3b66] transition hover:bg-white/10"
                  >
                    {topic}
                  </Link>
                ))}
              </div>
            </div>

            <section className="mt-8">
              <h2 className="text-3xl font-black">
                Recent Reviews
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {reviewSnippets.map((review, index) => (
                  <div
                    key={review}
                    className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5"
                  >
                    <p className="text-sm text-yellow-200">
                      5.0 rating
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5c3b66]">
                      {review}
                    </p>
                    <p className="mt-4 text-xs text-[#8b6a95]">
                      Verified user {index + 1}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </section>
        </section>
      </section>
    </main>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/75 p-4">
      <p className="text-xs text-[#8b6a95]">
        {label}
      </p>
      <h3 className="mt-2 text-xl font-black">
        {value}
      </h3>
    </div>
  );
}

function InfoCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-pink-50/70 p-5">
      <p className="text-sm text-[#8b6a95]">
        {title}
      </p>
      <h3 className="mt-2 text-2xl font-black">
        {text}
      </h3>
    </div>
  );
}
