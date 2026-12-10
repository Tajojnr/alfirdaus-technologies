import type { Metadata } from "next";
import FounderSection from "@/components/home/FounderSection";
import GallerySection from "@/components/home/GallerySection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover how years of teaching Qur'an and working inside Islamic schools led to the founding of Alfirdaus Technologies Limited.",
  alternates: {
    canonical: "/our-story",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Our Story | Alfirdaus Technologies",
    description:
      "Alfirdaus did not begin with software. It began in a Qur'an classroom.",
    url: "/our-story",
  },
};

const timeline = [
  {
    year: "2019",
    label: "The classroom",
    title: "It began with the Qur'an.",
    text: "At sixteen, the journey began with teaching Qur'an after graduating from El-Kanemi College of Islamic Theology in Maiduguri. The first classroom was at a school managed by the founder's father, Ustaz Tajuddeen, later known as Al-Firdaus Islamic Academy.",
  },
  {
    year: "2021",
    label: "Professional teaching",
    title: "Education became the profession.",
    text: "After spending time in Abuja refining Qur'an memorization, the journey continued at Salim Global Integrated Academy in Shuwari, Maiduguri, as a professional Qur'an teacher.",
  },
  {
    year: "2021–23",
    label: "Education & technology",
    title: "Two paths began to meet.",
    text: "Teaching continued alongside formal computer studies, including a Diploma in Computer Application with Internet. At Tudun Wada Model Islamic School, the mentorship of Ustadh Al-Amin Qasim further shaped an approach to teaching built on discipline and thoughtful methodology.",
  },
  {
    year: "2024",
    label: "Administration",
    title: "The view expanded beyond the classroom.",
    text: "A move to Al-Mafaz Academy in Abuja brought responsibility as Chief Administrative Officer. Working in administration revealed another side of education: the systems, records, processes, and people required to keep a school functioning well.",
  },
  {
    year: "2025",
    label: "The problem",
    title: "A recurring weakness became impossible to ignore.",
    text: "While teaching Qur'an, Arabic, and Islamic Studies at Al-Iman Secondary School in Keffi, one problem stood out: Qur'an memorization records were still heavily dependent on paper. Progress was difficult to analyse, records were vulnerable to loss, and management lacked a clear view across students and classes.",
  },
  {
    year: "2026",
    label: "The first system",
    title: "The problem became a project.",
    text: "At Misbahul Ilm Schools in Kurudu, Abuja, development began on a simple Hifz tracking system for one classroom. Building it required deeper technical skills, leading to intensive study and experimentation with modern web development.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative py-24 md:py-36">
          <div className="max-w-5xl">
            <p className="eyebrow">Our story</p>

            <h1 className="text-balance mt-7 text-[clamp(3.4rem,7vw,7rem)] font-light leading-[0.96] tracking-[-0.06em] text-ivory">
              It didn&apos;t begin with software.
              <br />
              <span className="gold-text">It began with the Qur&apos;an.</span>
            </h1>

            <p className="mt-9 max-w-2xl text-base font-light leading-8 text-white/55 md:text-[1.05rem]">
              Before Alfirdaus Technologies became a company, there were years
              spent teaching, learning, administering schools, and experiencing
              the challenges of Islamic education from inside the institution.
            </p>
          </div>

          <div className="mt-16 flex items-center gap-4 border-t border-white/[0.06] pt-6">
            <span className="h-px w-8 bg-emerald-light" aria-hidden="true" />
            <span className="text-[0.62rem] font-medium uppercase tracking-[0.15em] text-white/55">
              Maiduguri · Abuja · Keffi · 2019, Today
            </span>
          </div>
        </div>
      </section>

      {/* Opening */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-28">
            <div>
              <p className="eyebrow">Before Alfirdaus</p>
            </div>

            <div>
              <p className="text-balance max-w-4xl text-[clamp(2rem,4vw,3.8rem)] font-light leading-[1.15] tracking-[-0.04em] text-ivory">
                The company was shaped by the same institutions it now exists
                to serve.
              </p>

              <p className="mt-8 max-w-2xl text-sm font-light leading-7 text-white/55">
                The journey moved through Qur&apos;an classrooms, school
                administration, Arabic and Islamic Studies teaching, computer
                education, and eventually software development. Technology did
                not come first. Understanding the problem did.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="mb-14 max-w-xl">
            <p className="eyebrow">The journey</p>
            <h2 className="mt-5 text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
              From classroom to company.
            </h2>
          </div>

          <div className="border-t border-white/[0.07]">
            {timeline.map((item) => (
              <article
                key={`${item.year}-${item.label}`}
                className="group grid gap-5 border-b border-white/[0.07] py-9 md:grid-cols-[0.4fr_0.65fr_1.1fr_1.6fr] md:gap-8 md:py-11"
              >
                <span className="font-mono text-sm text-gold">
                  {item.year}
                </span>

                <span className="text-[0.62rem] font-medium uppercase tracking-[0.14em] text-white/55">
                  {item.label}
                </span>

                <h3 className="max-w-xs text-lg font-medium leading-7 tracking-[-0.025em] text-ivory">
                  {item.title}
                </h3>

                <p className="max-w-xl text-[0.8rem] font-light leading-7 text-white/55">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Iteration */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-ink-soft">

        <div className="site-container relative py-24 md:py-32">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Iteration</p>

              <p className="mt-8 font-mono text-[clamp(4rem,9vw,8rem)] font-light leading-none tracking-[-0.06em] text-gold">
                20+
              </p>

              <p className="mt-3 text-xs uppercase tracking-[0.14em] text-white/55">
                versions explored
              </p>
            </div>

            <div>
              <h2 className="text-balance max-w-3xl text-[clamp(2.2rem,4.5vw,4.4rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
                The discarded versions were part of building the right one.
              </h2>

              <p className="mt-7 max-w-2xl text-sm font-light leading-8 text-white/55">
                More than twenty versions of the software were built and
                abandoned while the idea developed. Each iteration exposed a
                new lesson about the technology, the workflow, or the problem
                itself. Within roughly six months, a classroom tool had grown
                into a much larger vision for Islamic education technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Name */}
      <section className="bg-emerald-dark/20">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div>
              <p className="eyebrow">The name</p>
              <p className="mt-6 text-sm font-light leading-7 text-white/55">
                A connection back to where the journey started.
              </p>
            </div>

            <div>
              <h2 className="text-balance text-[clamp(2.5rem,5vw,5rem)] font-light leading-[1.04] tracking-[-0.05em] text-ivory">
                Al-Firdaus became more than the name of a school.
              </h2>

              <div className="mt-9 max-w-2xl space-y-6 text-sm font-light leading-8 text-white/55">
                <p>
                  As the project grew beyond a single application, the
                  founder sought the advice of his father, whose management of
                  Al-Firdaus Islamic Academy had been part of the journey from
                  the beginning.
                </p>

                <p>
                  With his support and blessing, the name Al-Firdaus was
                  carried into a new chapter: Alfirdaus Technologies.
                </p>
              </div>

              <blockquote className="mt-12 border-l border-gold/50 pl-7">
                <p className="text-balance text-2xl font-light leading-9 tracking-[-0.03em] text-ivory md:text-3xl md:leading-10">
                  “We don&apos;t build software based on assumptions. We build
                  solutions from experience.”
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Today */}
      <section className="border-t border-white/[0.06] bg-ink">
        <div className="site-container py-24 md:py-32">
          <div className="max-w-4xl">
            <p className="eyebrow">Today</p>

            <h2 className="mt-6 text-balance text-[clamp(2.5rem,5vw,5rem)] font-light leading-[1.05] tracking-[-0.05em] text-ivory">
              Technology built around Islamic education.{" "}
              <span className="text-white/55">Not the other way around.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-sm font-light leading-8 text-white/55">
              Alfirdaus Technologies exists to empower Islamic schools with
              practical technology: preserving excellence in Qur&apos;an
              education, simplifying administration, strengthening access to
              educators, and helping institutions focus more of their time on
              shaping lives.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/solutions"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
              >
                Explore our solutions
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] px-7 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
              >
                Talk to Alfirdaus
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GallerySection />

      <FounderSection />
    </>
  );
}