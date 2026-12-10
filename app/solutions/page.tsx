import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Solutions for Islamic Schools",
  description:
    "Explore Alfirdaus Technologies solutions for Qur'an memorization, teacher recruitment, JAMB preparation, school websites, custom software, and digital scholarship.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Technology Solutions for Islamic Schools | Alfirdaus Technologies",
    description:
      "Practical technology built around the real challenges of Islamic schools, educators, students, and scholars.",
    url: "/solutions",
  },
};

const solutions = [
  {
    number: "01",
    category: "Flagship product",
    title: "Alfirdaus SMS",
    statement: "One system for your whole school.",
    description:
      "A complete school management system built around your school: boarding and hostels, staff and student attendance, results, fees, Tahfeez and JAMB practice. One-time payment, no subscription, and the software is yours. Launching soon.",
    href: "/products/sms",
    featured: true,
  },
  {
    number: "02",
    category: "Tahfeez-only schools",
    title: "Hifz Management System",
    statement: "Know where every student stands.",
    description:
      "Replace scattered paper records with a clearer way to track Qur'an memorization, revision, class performance, and students who need attention.",
    href: "/products/hifz",
  },
  {
    number: "03",
    category: "Digital presence",
    title: "Islamic School Websites",
    statement: "Your school, online.",
    description:
      "Professional websites that communicate your school's Islamic identity, Qur'an programme, academics, admissions, and community clearly.",
    href: "/solutions/school-websites",
  },
  {
    number: "04",
    category: "Teacher recruitment · Coming soon",
    title: "EduHire Nigeria",
    statement: "The right teacher shouldn't be hard to find.",
    description:
      "A focused platform designed to help Islamic schools connect with qualified Qur'an, Arabic, Tahfiz, and education professionals.",
    href: "/products/eduhire",
  },
  {
    number: "05",
    category: "Student preparation",
    title: "Alfirdaus JAMB Forge",
    statement: "Prepare with purpose. Practice with direction.",
    description:
      "Structured JAMB preparation that brings practice, learning, and progress tracking into one focused student experience.",
    href: "/products/jamb-forge",
  },
  {
    number: "06",
    category: "Bespoke systems",
    title: "Custom Software",
    statement: "Built around the way your school works.",
    description:
      "When off-the-shelf software cannot handle your processes, we design systems around the workflows your institution actually uses.",
    href: "/solutions/custom-software",
  },
  {
    number: "07",
    category: "Knowledge & scholarship",
    title: "Scholar Websites",
    statement: "Give your knowledge a digital home.",
    description:
      "Professional digital platforms for professors, scholars, and educators to organize and preserve publications, lectures, research, and resources.",
    href: "/solutions/scholar-websites",
  },
  {
    number: "08",
    category: "For businesses",
    title: "Flagship Websites and Stores",
    statement: "Websites that feel like your brand.",
    description:
      "Cinematic 3D websites and online stores with AI assistants, for car dealers, real estate firms, watchmakers and gadget retailers.",
    href: "/solutions/flagship-websites",
  },
];

export default function SolutionsPage() {
  const [flagship, ...otherSolutions] = solutions;

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative py-24 md:py-32">
          <div className="rise-group max-w-4xl">
            <p className="eyebrow">Our solutions</p>

            <h1 className="text-balance mt-7 text-[clamp(3rem,6vw,5.8rem)] font-light leading-[0.99] tracking-[-0.055em] text-ivory">
              Start with the problem,{" "}
              <span className="gold-text">not the technology.</span>
            </h1>

            <p className="text-pretty mt-8 max-w-2xl text-base font-light leading-8 text-white/50 md:text-[1.05rem]">
              Alfirdaus builds practical solutions around the challenges schools,
              educators and businesses already recognize, from Qur&apos;an
              memorization and school administration to recruitment,
              preparation, and flagship digital experiences.
            </p>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-white/[0.06] pt-6">
            <span className="h-px w-8 bg-emerald-light" aria-hidden="true" />
            <p className="text-[0.66rem] font-medium uppercase tracking-[0.15em] text-white/55">
              Eight solutions · One standard · Built to last
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{flagship.category}</p>
              <h2 className="mt-4 text-2xl font-light tracking-[-0.035em] text-ivory md:text-3xl">
                Our starting point
              </h2>
            </div>

            <span className="hidden font-mono text-xs text-white/55 md:block">
              {flagship.number} / {String(solutions.length).padStart(2, "0")}
            </span>
          </div>

          <Link
            href={flagship.href}
            className="group relative block overflow-hidden border border-emerald/35 bg-[#0b1510] transition-colors duration-300 hover:border-emerald-light/50"
          >

            <div className="relative grid gap-12 p-7 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
              <div className="flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[0.65rem] text-gold/60">
                    {flagship.number}
                  </span>

                  <h3 className="mt-7 text-[clamp(2rem,4vw,4rem)] font-light leading-[1.04] tracking-[-0.045em] text-ivory">
                    {flagship.title}
                  </h3>

                  <p className="mt-5 text-lg font-light text-gold">
                    {flagship.statement}
                  </p>
                </div>

                <div className="mt-10 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-white/55">
                  Explore {flagship.title}
                  <span
                    className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </div>

              <div className="flex min-h-64 items-end border-l border-white/[0.06] lg:pl-12">
                <p className="max-w-xl text-[1rem] font-light leading-8 text-white/55 md:text-lg md:leading-9">
                  {flagship.description}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Across schools and businesses</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
              Different challenges.
              <br />
              <span className="text-white/55">Purpose-built answers.</span>
            </h2>
          </div>

          <div className="grid border-t border-white/[0.07] md:grid-cols-2">
            {otherSolutions.map((solution, index) => (
              <Link
                key={solution.href}
                href={solution.href}
                className={`group relative min-h-[22rem] border-b border-white/[0.07] p-7 transition-colors duration-300 hover:bg-white/[0.025] md:p-9 ${
                  index % 2 === 0 ? "md:border-r" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.62rem] text-gold/50">
                    {solution.number}
                  </span>
                  <span className="text-[0.58rem] font-medium uppercase tracking-[0.15em] text-white/55">
                    {solution.category}
                  </span>
                </div>

                <h3 className="mt-14 text-2xl font-medium tracking-[-0.035em] text-ivory md:text-[1.7rem]">
                  {solution.title}
                </h3>

                <p className="mt-3 text-sm font-medium text-gold/85">
                  {solution.statement}
                </p>

                <p className="mt-6 max-w-md text-[0.8rem] font-light leading-6 text-white/55">
                  {solution.description}
                </p>

                <span className="absolute bottom-8 right-8 flex size-9 items-center justify-center rounded-full border border-white/[0.08] text-gold transition-all duration-300 group-hover:border-gold/30 group-hover:bg-gold group-hover:text-ink">
                  <span
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-ink-soft">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">Not sure where to start?</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                Tell us what your institution is struggling with.
              </h2>
              <p className="mt-4 max-w-xl text-sm font-light leading-7 text-white/55">
                We&apos;ll help you determine whether an existing Alfirdaus
                solution fits the problem or whether something more specific is
                needed.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Talk to Alfirdaus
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