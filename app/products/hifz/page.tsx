import type { Metadata } from "next";
import Link from "next/link";
import ProductScreenshot from "@/components/product/ProductScreenshot";
import JsonLd from "@/components/seo/JsonLd";

const hifzSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://alfirdaus.com.ng/products/hifz#software",
  name: "Alfirdaus Hifz",
  url: "https://alfirdaus.com.ng/products/hifz",
  description:
    "A Hifz management system for tracking Qur'an memorization, Murajaah, student progress, missed targets, history, and reporting.",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  publisher: {
    "@id": "https://alfirdaus.com.ng/#organization",
  },
};

export const metadata: Metadata = {
  title: "Hifz Management System for Islamic Schools",
  description:
    "Track Qur'an memorization, Murajaah, student progress, missed targets, and Hifz reports with Alfirdaus Hifz, built around the real workflows of Islamic schools.",
  alternates: {
    canonical: "/products/hifz",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Alfirdaus Hifz | Qur'an Memorization Management System",
    description:
      "Know where every student stands. Manage Qur'an memorization and revision with a system designed around Islamic schools.",
    url: "/products/hifz",
  },
};

const challenges = [
  {
    number: "01",
    title: "Records become fragmented",
    text: "Paper notebooks and separate class records make it difficult to maintain one reliable picture of a student's memorization journey.",
  },
  {
    number: "02",
    title: "Problems appear too late",
    text: "Without a clear overview, struggling students can go unnoticed until their memorization or revision has already fallen behind.",
  },
  {
    number: "03",
    title: "Progress is difficult to analyse",
    text: "School leaders need more than stored records. They need to understand how students, classes, and programmes are progressing.",
  },
];

const capabilities = [
  "Memorization progress tracking",
  "Murajaah and revision records",
  "Student-level Hifz history",
  "Missed-target visibility",
  "Progress report generation",
  "Teacher and management visibility",
];

export default function HifzPage() {
  return (
    <>
      <JsonLd data={hifzSoftwareSchema} />
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative flex min-h-[calc(100vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Hero copy */}
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span
                  className="h-px w-8 bg-emerald-light"
                  aria-hidden="true"
                />
                <p className="eyebrow">Alfirdaus Hifz</p>
              </div>

              <h1 className="text-balance text-[clamp(3.2rem,6vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
                Know where every{" "}
                <span className="gold-text">student stands.</span>
              </h1>

              <p className="text-pretty mt-8 max-w-xl text-base font-light leading-8 text-white/50 md:text-[1.05rem]">
                A Hifz management system designed to help Islamic schools track
                Qur&apos;an memorization, Murajaah, student progress, missed
                targets, and reporting without depending on scattered paper
                records.
              </p>

              <div className="mt-9">
  <div className="flex flex-col gap-3 sm:flex-row">
    <Link
      href="/demo/hifz"
      className="group inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-6 text-[0.75rem] font-semibold text-black shadow-[0_10px_35px_rgba(201,160,61,0.1)] transition-all duration-200 hover:border-[#f3cf78] hover:bg-[#f3cf78] hover:shadow-[0_10px_40px_rgba(201,160,61,0.16)]"
    >
      Try interactive demo

      <span
        className="ml-3 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </Link>

    <Link
      href="/contact?interest=hifz"
      className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.025] px-6 text-[0.75rem] font-medium text-white/75 transition-colors hover:border-white/25 hover:bg-white/[0.05] hover:text-ivory"
    >
      Discuss Hifz with us
    </Link>
  </div>

  <a
    href="#how-it-works"
    className="mt-5 inline-flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-ivory"
  >
    Or explore how it works

    <span className="text-gold" aria-hidden="true">
      ↓
    </span>
  </a>
</div>

              <p className="mt-8 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-white/55">
                Designed from real Qur&apos;an classroom experience
              </p>
            </div>

            {/* Real product screenshot */}
            <div className="relative">

              <div className="relative">
                <ProductScreenshot
                  src="/products/hifz/hifz-error-detection.png"
                  alt="Alfirdaus Hifz management system showing a student memorization record and an alert for missed weekly targets"
                  label="Alfirdaus Hifz · Product interface"
                  priority
                />

                <div className="absolute -bottom-6 -left-5 hidden max-w-xs border border-gold/20 bg-[#0d1510]/95 px-5 py-4 shadow-xl shadow-black/30 backdrop-blur-md md:block">
                  <p className="text-[0.55rem] font-medium uppercase tracking-[0.14em] text-gold">
                    Early visibility
                  </p>

                  <p className="mt-2 text-sm font-light leading-6 text-ivory">
                    Identify missed targets before they become patterns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="eyebrow">The problem</p>

              <h2 className="mt-5 max-w-md text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Paper records can only tell you so much.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base font-light leading-8 text-white/55">
                Qur&apos;an memorization creates valuable information every
                day. When that information lives only in notebooks, it becomes
                difficult for teachers and school leaders to see the complete
                picture.
              </p>

              <div className="mt-10 border-t border-white/[0.07]">
                {challenges.map((challenge) => (
                  <article
                    key={challenge.number}
                    className="grid gap-4 border-b border-white/[0.07] py-7 md:grid-cols-[4rem_0.8fr_1.2fr]"
                  >
                    <span className="font-mono text-[0.62rem] text-gold/50">
                      {challenge.number}
                    </span>

                    <h3 className="text-sm font-medium text-ivory">
                      {challenge.title}
                    </h3>

                    <p className="text-[0.78rem] font-light leading-6 text-white/55">
                      {challenge.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="how-it-works" className="scroll-mt-24 bg-ink">
        <div className="site-container section-space">
          <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">The solution</p>

              <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Turn daily records into{" "}
                <span className="text-white/55">useful visibility.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm font-light leading-7 text-white/55">
                Teachers record the work they already do. Alfirdaus Hifz
                organizes those records so progress is easier to understand
                across individual students and the wider Qur&apos;an
                programme.
              </p>
            </div>

            <div className="grid sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <div
                  key={capability}
                  className={`min-h-44 border-b border-white/[0.07] p-6 ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  } ${index < 2 ? "sm:border-t" : ""}`}
                >
                  <span className="font-mono text-[0.58rem] text-gold/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-8 max-w-[15rem] text-base font-medium leading-6 text-ivory">
                    {capability}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real history screenshot */}
      <section className="border-t border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Inside the system</p>
            </div>

            <div>
              <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,4rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
                Progress should have a history,{" "}
                <span className="text-white/55">
                  not just a current value.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm font-light leading-7 text-white/55">
                Review previous Hifz and Murajaah records, understand
                consistency over time, and keep the student&apos;s
                memorization journey in one clearer record.
              </p>
            </div>
          </div>

          <ProductScreenshot
            src="/products/hifz/hifz-history.png"
            alt="Alfirdaus Hifz progress history showing weekly Hifz and Murajaah records, Safha totals, and student status"
            label="Student progress history"
          />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="border border-white/[0.07] bg-white/[0.018] p-6 md:p-8">
              <span className="font-mono text-[0.6rem] text-gold/50">
                01
              </span>

              <h3 className="mt-6 text-lg font-medium text-ivory">
                Follow the journey
              </h3>

              <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/55">
                Hifz and Murajaah entries remain visible as a chronological
                record instead of disappearing into separate notebooks.
              </p>
            </article>

            <article className="border border-white/[0.07] bg-white/[0.018] p-6 md:p-8">
              <span className="font-mono text-[0.6rem] text-gold/50">
                02
              </span>

              <h3 className="mt-6 text-lg font-medium text-ivory">
                Understand consistency
              </h3>

              <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/55">
                Historical records make patterns easier to see across
                memorization, revision, Safhas completed, and weekly status.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Report generation */}
      <section className="border-t border-white/[0.06] bg-ink">
        <div className="site-container section-space">
          <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Reporting</p>

              <h2 className="mt-5 max-w-lg text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Turn recorded progress into useful reports.
              </h2>

              <p className="mt-6 max-w-md text-sm font-light leading-7 text-white/55">
                Use information already captured through the Hifz workflow to
                prepare student progress reports without reconstructing the
                memorization history manually.
              </p>
            </div>

            <ProductScreenshot
              src="/products/hifz/hifz-report-generation.png"
              alt="Alfirdaus Hifz interface for generating weekly or end-of-term student progress reports"
              label="Report generation"
            />
          </div>
        </div>
      </section>

      {/* Product philosophy */}
      <section className="border-y border-white/[0.06] bg-emerald-dark/20">
        <div className="site-container py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Why it matters</p>
            </div>

            <div>
              <blockquote className="text-balance text-[clamp(2.2rem,4.5vw,4.4rem)] font-light leading-[1.1] tracking-[-0.045em] text-ivory">
                The goal is not simply to digitize a notebook.{" "}
                <span className="text-gold">
                  It is to make the information more useful.
                </span>
              </blockquote>

              <p className="mt-8 max-w-2xl text-sm font-light leading-8 text-white/55">
                Better visibility can help teachers respond earlier, help
                management understand programme performance, and preserve a
                clearer record of each student&apos;s Qur&apos;an journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Origin */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="eyebrow">Why it exists</p>

            <blockquote className="mt-7 text-balance text-[clamp(2rem,4vw,4rem)] font-light leading-[1.12] tracking-[-0.04em] text-ivory">
              “Alfirdaus Hifz did not begin as a software idea.{" "}
              <span className="text-gold">
                It began as a classroom problem.
              </span>
              ”
            </blockquote>

            <p className="mt-8 max-w-2xl text-sm font-light leading-7 text-white/55">
              After years of teaching Qur&apos;an and later working in school
              administration, the need for a clearer way to manage
              memorization progress became impossible to ignore. The first
              version was built for one classroom. The vision grew from there.
            </p>

            <Link
              href="/our-story"
              className="mt-8 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-white/55 transition-colors hover:text-ivory"
            >
              Read the Alfirdaus story
              <span className="text-gold" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">For your Qur&apos;an programme</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                See whether Alfirdaus Hifz fits the way your school works.
              </h2>

              <p className="mt-5 max-w-xl text-sm font-light leading-7 text-white/55">
                Tell us how your school currently records memorization and
                revision, and where the process is becoming difficult to
                manage.
              </p>
            </div>

            <Link
              href="/contact?interest=hifz"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Discuss your Hifz programme
              <span className="ml-3" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}