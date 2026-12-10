import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";

const customSoftwareServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://alfirdaus.com.ng/solutions/custom-software#service",
  name: "Custom Software Development for Islamic Schools and Institutions",
  url: "https://alfirdaus.com.ng/solutions/custom-software",
  description:
    "Custom software designed around the workflows, records, administration, and operational requirements of Islamic schools and educational institutions.",
  provider: {
    "@id": "https://alfirdaus.com.ng/#organization",
  },
  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },
};

export const metadata: Metadata = {
  title: "Custom Software for Islamic Schools & Institutions",
  description:
    "Custom software development for Islamic schools and education institutions. Alfirdaus designs practical systems around your real workflows, records, reporting, and administration needs.",
  alternates: {
    canonical: "/solutions/custom-software",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Custom Software for Islamic Schools | Alfirdaus Technologies",
    description:
      "When existing software does not fit the way your institution works, we build around the problem.",
    url: "/solutions/custom-software",
  },
};

const examples = [
  {
    number: "01",
    title: "Student records",
    text: "Systems for organizing the student information your institution actually needs to maintain.",
  },
  {
    number: "02",
    title: "Attendance",
    text: "Attendance workflows designed around your classes, staff, students, and reporting requirements.",
  },
  {
    number: "03",
    title: "Examinations",
    text: "Tools for assessment records, results, reporting, and academic workflows where generic systems fall short.",
  },
  {
    number: "04",
    title: "Fees & payments",
    text: "Internal systems for recording and understanding financial obligations and payment status.",
  },
  {
    number: "05",
    title: "Staff operations",
    text: "Support the administrative processes used to organize staff information and internal responsibilities.",
  },
  {
    number: "06",
    title: "Unique workflows",
    text: "For processes specific to your institution that cannot be represented properly by off-the-shelf software.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    text: "We begin with the problem, the people experiencing it, and the way the institution currently works.",
  },
  {
    number: "02",
    title: "Map",
    text: "We turn the existing workflow into clear requirements before deciding what technology should be built.",
  },
  {
    number: "03",
    title: "Design",
    text: "The system structure and interface are designed around actual users rather than forcing users into an arbitrary workflow.",
  },
  {
    number: "04",
    title: "Build",
    text: "Development focuses on the agreed problem and the functionality required to solve it well.",
  },
  {
    number: "05",
    title: "Implement",
    text: "The solution moves from development into real institutional use with a deliberate implementation process.",
  },
  {
    number: "06",
    title: "Improve",
    text: "Real-world use exposes opportunities for refinement, support, and future development.",
  },
];

export default function CustomSoftwarePage() {
  return (
    <>
      <JsonLd data={customSoftwareServiceSchema} />
      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative flex min-h-[calc(88vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow">Custom software</p>

              <h1 className="text-balance mt-7 max-w-5xl text-[clamp(3.2rem,6vw,6rem)] font-light leading-[0.97] tracking-[-0.06em] text-ivory">
                Your software should work the way{" "}
                <span className="gold-text">your institution works.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base font-light leading-8 text-white/55 md:text-[1.05rem]">
                When existing software cannot properly handle an important
                process, Alfirdaus can design a system around the workflow,
                people, and information your institution actually depends on.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact?interest=custom-software"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
                >
                  Tell us the problem
                </Link>

                <a
                  href="#approach"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] px-7 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
                >
                  See our approach
                  <span className="ml-3 text-gold" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            {/* Workflow visual */}
            <div className="relative hidden lg:block">

              <div className="relative border border-white/[0.08] bg-[#0a100c]/95 p-8">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
                  <div>
                    <p className="text-[0.55rem] uppercase tracking-[0.15em] text-gold/65">
                      System design
                    </p>
                    <p className="mt-2 text-sm text-white/60">
                      Built around the workflow
                    </p>
                  </div>

                  <span className="font-mono text-[0.55rem] text-white/55">
                    ALF / CUSTOM
                  </span>
                </div>

                <div className="py-9">
                  {[
                    ["01", "Existing process"],
                    ["02", "Operational problem"],
                    ["03", "System requirements"],
                    ["04", "Purpose-built solution"],
                  ].map(([number, label], index) => (
                    <div key={number}>
                      <div className="group flex items-center gap-5 border border-white/[0.06] bg-white/[0.018] p-5">
                        <span className="font-mono text-[0.58rem] text-gold/50">
                          {number}
                        </span>

                        <span className="text-sm font-light text-white/55">
                          {label}
                        </span>

                        <span className="ml-auto size-1.5 rounded-full bg-emerald-light" />
                      </div>

                      {index < 3 ? (
                        <div
                          className="ml-8 h-5 w-px bg-gradient-to-b from-emerald/60 to-white/10"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>

                <p className="border-t border-white/[0.06] pt-5 text-[0.6rem] leading-5 text-white/55">
                  Technology is selected after the problem is understood, not
                  before.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div>
              <p className="eyebrow">When standard software falls short</p>
            </div>

            <div>
              <h2 className="max-w-4xl text-[clamp(2.3rem,4.5vw,4.4rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
                Not every institutional problem{" "}
                <span className="text-white/55">
                  fits inside someone else&apos;s template.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base font-light leading-8 text-white/55">
                Schools develop their own processes over years of operation.
                Sometimes a standard platform handles them well. Sometimes it
                forces staff into workarounds, duplicated records, or manual
                processes that the software was supposed to eliminate.
              </p>

              <p className="mt-5 max-w-2xl text-sm font-light leading-7 text-white/55">
                Custom development is appropriate when the problem is
                important enough and specific enough that adapting the
                institution to unsuitable software would create more friction
                than solving the original problem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="mb-14 max-w-3xl">
            <p className="eyebrow">What could be built</p>

            <h2 className="mt-5 text-[clamp(2.3rem,4.5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
              Start with what your team{" "}
              <span className="text-white/55">struggles to manage.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm font-light leading-7 text-white/55">
              These are examples, not fixed packages. The point of custom
              software is that the scope follows the problem.
            </p>
          </div>

          <div className="grid border-t border-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {examples.map((item, index) => (
              <article
                key={item.number}
                className={`min-h-64 border-b border-white/[0.07] p-7 ${
                  index % 3 !== 2 ? "lg:border-r" : ""
                }`}
              >
                <span className="font-mono text-[0.6rem] text-gold/45">
                  {item.number}
                </span>

                <h3 className="mt-9 text-lg font-medium tracking-[-0.025em] text-ivory">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-xs text-[0.78rem] font-light leading-6 text-white/55">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section
        id="approach"
        className="scroll-mt-24 border-y border-white/[0.06] bg-ink-soft"
      >
        <div className="site-container section-space">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">How we approach it</p>

              <h2 className="mt-5 max-w-lg text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Understand first.
                <br />
                Build second.
              </h2>

              <p className="mt-6 max-w-md text-sm font-light leading-7 text-white/55">
                Writing code too early can produce an impressive solution to
                the wrong problem. The discovery process matters.
              </p>
            </div>

            <div className="border-t border-white/[0.07]">
              {process.map((step) => (
                <article
                  key={step.number}
                  className="grid gap-4 border-b border-white/[0.07] py-7 sm:grid-cols-[4rem_0.7fr_1.3fr]"
                >
                  <span className="font-mono text-[0.6rem] text-gold/50">
                    {step.number}
                  </span>

                  <h3 className="text-sm font-medium text-ivory">
                    {step.title}
                  </h3>

                  <p className="text-[0.78rem] font-light leading-6 text-white/55">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Origin connection */}
      <section className="bg-emerald-dark/20">
        <div className="site-container py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="eyebrow">Our perspective</p>

            <blockquote className="mt-7 text-balance text-[clamp(2.2rem,4.5vw,4.4rem)] font-light leading-[1.1] tracking-[-0.045em] text-ivory">
              Alfirdaus itself began because an existing way of working{" "}
              <span className="text-gold">wasn&apos;t good enough.</span>
            </blockquote>

            <p className="mt-8 max-w-2xl text-sm font-light leading-8 text-white/55">
              The first Hifz system started with a real classroom workflow and
              a problem that paper records were not solving well. That same
              principle informs how we think about bespoke technology for other
              institutions.
            </p>

            <Link
              href="/our-story"
              className="mt-8 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-white/55 transition-colors hover:text-ivory"
            >
              Read our story
              <span className="text-gold" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] bg-ink">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">Have a difficult workflow?</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                Describe the problem before worrying about the software.
              </h2>

              <p className="mt-5 max-w-xl text-sm font-light leading-7 text-white/55">
                Tell us what your institution is trying to manage, how it works
                today, and where the process is failing.
              </p>
            </div>

            <Link
              href="/contact?interest=custom-software"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Tell us the problem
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