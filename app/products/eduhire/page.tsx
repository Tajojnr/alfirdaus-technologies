import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EduHire Nigeria | Teacher Recruitment for Islamic Schools",
  description:
    "EduHire Nigeria is coming soon: an Alfirdaus platform to help Islamic schools and educators connect for Qur'an, Arabic, Islamic Studies and Tahfiz roles.",
  alternates: {
    canonical: "/products/eduhire",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "EduHire Nigeria | Alfirdaus Technologies",
    description:
      "A recruitment platform being built around the hiring needs of Islamic schools and educators in Nigeria.",
    url: "/products/eduhire",
  },
};

const schoolNeeds = [
  "Search for educators by relevant teaching areas",
  "Publish vacancies for Islamic education roles",
  "Review structured teacher profiles",
  "Reduce dependence on scattered recruitment channels",
];

const teacherNeeds = [
  "Create a professional educator profile",
  "Present qualifications and teaching experience",
  "Discover relevant opportunities",
  "Make skills easier for schools to find",
];

export default function EduHirePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative flex min-h-[calc(85vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="mb-7 flex items-center gap-4">
                <p className="eyebrow">EduHire Nigeria</p>

                <span className="rounded-full border border-gold/20 bg-gold/[0.06] px-3 py-1 text-[0.56rem] font-medium uppercase tracking-[0.13em] text-gold">
                  Coming soon
                </span>
              </div>

              <h1 className="text-balance max-w-4xl text-[clamp(3rem,6vw,5.8rem)] font-light leading-[0.99] tracking-[-0.055em] text-ivory">
                The right teacher shouldn&apos;t be{" "}
                <span className="gold-text">hard to find.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base font-light leading-8 text-white/55 md:text-[1.05rem]">
                EduHire Nigeria is being built to create a more focused way for
                Islamic schools and educators to find each other, especially
                across Qur&apos;an, Arabic, Islamic Studies, Tahfiz, and related
                education roles.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact?interest=eduhire-school"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-6 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
                >
                  Join the waitlist as a school
                </Link>

                <Link
                  href="/contact?interest=eduhire-teacher"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.02] px-6 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
                >
                  Join as an educator
                </Link>
              </div>

              <p className="mt-5 max-w-md text-sm font-light leading-7 text-white/60">
                EduHire is not open yet. Leave your details and we will let you
                know the moment it launches.
              </p>
            </div>

            {/* Network visual */}
            <div className="relative hidden lg:block">

              <div className="relative border border-white/[0.08] bg-[#0b110d]/90 p-8">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
                  <div>
                    <p className="text-[0.55rem] uppercase tracking-[0.16em] text-gold/65">
                      Recruitment network
                    </p>
                    <p className="mt-2 text-sm text-white/65">
                      Built for Islamic education
                    </p>
                  </div>

                  <span className="size-2 rounded-full bg-emerald-light shadow-[0_0_18px_rgba(26,122,90,.6)]" />
                </div>

                <div className="relative my-10 flex min-h-64 items-center justify-between">
                  <div className="relative z-10 w-36 border border-emerald/30 bg-ink-soft p-5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-emerald/15 text-xs text-emerald-light">
                      S
                    </span>
                    <p className="mt-4 text-sm font-medium text-ivory">
                      Islamic school
                    </p>
                    <p className="mt-1 text-[0.58rem] text-white/55">
                      Looking for the right educator
                    </p>
                  </div>

                  <div
                    className="absolute left-[8rem] right-[8rem] top-1/2 h-px bg-gradient-to-r from-emerald/50 via-gold/60 to-emerald/50"
                    aria-hidden="true"
                  >
                    <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gold/40 bg-ink-soft" />
                  </div>

                  <div className="relative z-10 w-36 border border-gold/20 bg-ink-soft p-5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-gold/10 text-xs text-gold">
                      E
                    </span>
                    <p className="mt-4 text-sm font-medium text-ivory">
                      Educator
                    </p>
                    <p className="mt-1 text-[0.58rem] text-white/55">
                      Ready for the right opportunity
                    </p>
                  </div>
                </div>

                <p className="border-t border-white/[0.06] pt-5 text-center text-[0.6rem] uppercase tracking-[0.14em] text-white/55">
                  A focused connection between schools and educators
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="eyebrow">The problem</p>

              <h2 className="mt-6 max-w-md text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Recruitment is often more informal than it should be.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base font-light leading-8 text-white/55">
                Islamic schools frequently depend on referrals, messaging
                groups, and personal networks when looking for educators. Those
                channels can be useful, but they make it difficult to search
                consistently, compare candidates, or maintain a reliable
                recruitment pipeline.
              </p>

              <div className="mt-10 grid gap-px bg-white/[0.07] sm:grid-cols-2">
                {[
                  "Vacancies scattered across different channels",
                  "Teacher information presented inconsistently",
                  "Qualified candidates difficult to discover",
                  "Schools repeatedly rebuilding recruitment networks",
                ].map((problem, index) => (
                  <div key={problem} className="bg-ink-soft p-6">
                    <span className="font-mono text-[0.58rem] text-gold/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="mt-6 max-w-xs text-sm font-light leading-6 text-white/55">
                      {problem}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two audiences */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="mb-14">
            <p className="eyebrow">One platform · Two sides</p>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.3rem,4.5vw,4.3rem)] font-light leading-[1.07] tracking-[-0.045em] text-ivory">
              Built for the school searching and{" "}
              <span className="text-white/55">the educator being discovered.</span>
            </h2>
          </div>

          <div className="grid border border-white/[0.07] lg:grid-cols-2">
            <article className="border-b border-white/[0.07] p-7 lg:border-b-0 lg:border-r lg:p-10">
              <div className="flex items-center justify-between">
                <p className="eyebrow">For schools</p>
                <span className="font-mono text-xs text-white/55">01</span>
              </div>

              <h3 className="mt-7 text-2xl font-light tracking-[-0.035em] text-ivory">
                Find with more structure.
              </h3>

              <div className="mt-9">
                {schoolNeeds.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 border-t border-white/[0.06] py-4"
                  >
                    <span className="mt-2 size-1.5 shrink-0 bg-emerald-light" />
                    <p className="text-sm font-light leading-6 text-white/55">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article className="p-7 lg:p-10">
              <div className="flex items-center justify-between">
                <p className="eyebrow">For educators</p>
                <span className="font-mono text-xs text-white/55">02</span>
              </div>

              <h3 className="mt-7 text-2xl font-light tracking-[-0.035em] text-ivory">
                Be easier to discover.
              </h3>

              <div className="mt-9">
                {teacherNeeds.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 border-t border-white/[0.06] py-4"
                  >
                    <span className="mt-2 size-1.5 shrink-0 bg-gold" />
                    <p className="text-sm font-light leading-6 text-white/55">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Status */}
      <section className="border-y border-white/[0.06] bg-emerald-dark/20">
        <div className="site-container py-20 md:py-28">
          <div className="grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <span className="inline-flex rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold">
                Currently in development
              </span>
            </div>

            <div>
              <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,4rem)] font-light leading-[1.1] tracking-[-0.04em] text-ivory">
                We&apos;re building EduHire carefully, not pretending it&apos;s
                finished.
              </h2>

              <p className="mt-7 max-w-2xl text-sm font-light leading-7 text-white/55">
                Schools and educators can express interest while development
                continues. Feedback from both sides can help shape a platform
                grounded in the realities of recruitment in Islamic education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink-soft">
        <div className="site-container py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="border border-white/[0.07] p-7 md:p-9">
              <p className="eyebrow">Schools</p>
              <h2 className="mt-5 text-2xl font-light tracking-[-0.035em] text-ivory">
                Looking for educators?
              </h2>
              <p className="mt-4 max-w-md text-sm font-light leading-7 text-white/55">
                Tell us about the recruitment challenges your school currently
                faces.
              </p>

              <Link
                href="/contact?interest=eduhire-school"
                className="mt-7 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-gold"
              >
                Register school interest
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="border border-white/[0.07] p-7 md:p-9">
              <p className="eyebrow">Educators</p>
              <h2 className="mt-5 text-2xl font-light tracking-[-0.035em] text-ivory">
                Interested in opportunities?
              </h2>
              <p className="mt-4 max-w-md text-sm font-light leading-7 text-white/55">
                Let us know what you teach and what you&apos;d want from a
                dedicated educator recruitment platform.
              </p>

              <Link
                href="/contact?interest=eduhire-teacher"
                className="mt-7 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-gold"
              >
                Register educator interest
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}