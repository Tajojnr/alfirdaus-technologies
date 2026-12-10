import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Image from "next/image";

const schoolWebsiteServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://alfirdaus.com.ng/solutions/school-websites#service",
  name: "Islamic School Website Design and Development",
  url: "https://alfirdaus.com.ng/solutions/school-websites",
  description:
    "Professional website design and development for Islamic schools, including Qur'an programmes, academics, admissions, school identity, and parent information.",
  provider: {
    "@id": "https://alfirdaus.com.ng/#organization",
  },
  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },
};

export const metadata: Metadata = {
  title: "Islamic School Website Design & Development",
  description:
    "Professional websites for Islamic schools in Nigeria, designed to communicate your Qur'an programme, academics, admissions, identity, and community clearly online.",
  alternates: {
    canonical: "/solutions/school-websites",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Islamic School Websites | Alfirdaus Technologies",
    description:
      "Professional school websites built around the information parents, students, and communities actually need.",
    url: "/solutions/school-websites",
  },
};

const websiteAreas = [
  {
    number: "01",
    title: "School identity",
    text: "Present your institution, values, leadership, history, and educational philosophy with the credibility they deserve.",
  },
  {
    number: "02",
    title: "Qur'an programmes",
    text: "Give Hifz, Tahfiz, Qur'an, Arabic, and Islamic Studies programmes proper visibility instead of burying them inside generic academic pages.",
  },
  {
    number: "03",
    title: "Admissions",
    text: "Make requirements, application information, school levels, and enquiry pathways easier for prospective parents to understand.",
  },
  {
    number: "04",
    title: "Academics",
    text: "Clearly communicate the school's academic programme alongside its Islamic educational identity.",
  },
  {
    number: "05",
    title: "Parent information",
    text: "Create an accessible home for announcements, resources, calendars, policies, and other information families regularly need.",
  },
  {
    number: "06",
    title: "Discovery",
    text: "Build a technically sound website that can be understood by search engines and easily used across phones, tablets, and computers.",
  },
];

export default function SchoolWebsitesPage() {
  return (
    <>
      <JsonLd data={schoolWebsiteServiceSchema} />
      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative flex min-h-[calc(88vh-5rem)] items-center py-20 md:py-28">
          <div className="max-w-5xl">
            <p className="eyebrow">Islamic school websites</p>

            <h1 className="text-balance mt-7 text-[clamp(3.2rem,6.5vw,6.4rem)] font-light leading-[0.97] tracking-[-0.06em] text-ivory">
              Your school,
              <br />
              <span className="gold-text">properly represented online.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base font-light leading-8 text-white/55 md:text-[1.05rem]">
              We design professional websites around the way Islamic schools
              communicate, giving Qur&apos;an education, academics,
              admissions, values, and community a clear digital home.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact?interest=school-website"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
              >
                Discuss your school website
              </Link>

              <a
                href="#live-work"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] px-7 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
              >
                See live work
                <span className="ml-3 text-gold" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="eyebrow">More than a website</p>

              <h2 className="mt-5 max-w-lg text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Parents often meet your school online before they enter your
                gate.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base font-light leading-8 text-white/55">
                A school website should answer important questions before a
                parent needs to make a phone call. What does the school stand
                for? How strong is its Qur&apos;an programme? What does it
                teach? How does admission work? Where is the school, and how
                can it be contacted?
              </p>

              <blockquote className="mt-10 border-l border-gold/50 pl-7 text-2xl font-light leading-9 tracking-[-0.03em] text-ivory">
                A generic website can put a school online. A thoughtful one
                helps people understand it.
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="mb-14 max-w-3xl">
            <p className="eyebrow">Built around your institution</p>

            <h2 className="mt-5 text-[clamp(2.3rem,4.5vw,4.3rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
              The information that matters,{" "}
              <span className="text-white/55">given room to matter.</span>
            </h2>
          </div>

          <div className="grid border-t border-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {websiteAreas.map((item, index) => (
              <article
                key={item.number}
                className={`min-h-64 border-b border-white/[0.07] p-7 ${
                  index % 3 !== 2 ? "lg:border-r" : ""
                } ${
                  index % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0"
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

      {/* Live work */}
      <section
        id="live-work"
        className="scroll-mt-24 border-y border-white/[0.06] bg-ink-soft"
      >
        <div className="site-container section-space">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Selected work</p>

              <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,4.2rem)] font-light leading-[1.06] tracking-[-0.045em] text-ivory">
                See a website already live.
              </h2>
            </div>

            <span className="inline-flex w-fit rounded-full border border-emerald/30 bg-emerald/[0.08] px-4 py-2 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-emerald-light">
              Live project
            </span>
          </div>

          <a
  href="https://elka.com.ng"
  target="_blank"
  rel="noopener noreferrer"
  className="group block"
  aria-label="Visit the live EL-KA website in a new tab"
>
  <div className="relative overflow-hidden border border-white/[0.08] bg-[#0b120e] transition-colors duration-300 group-hover:border-gold/25">
    {/* Actual website screenshot */}
    <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.07]">
      <Image
        src="/portfolio/elka/elka-website-homepage.png"
        alt="EL-KA website designed and developed by Alfirdaus Technologies"
        fill
        sizes="(max-width: 1152px) 100vw, 1152px"
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c0a]/35 via-transparent to-transparent" />

      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-ink/80 px-3 py-2 backdrop-blur-md">
        <span className="size-1.5 rounded-full bg-emerald-light shadow-[0_0_12px_rgba(26,122,90,.7)]" />

        <span className="text-[0.52rem] font-medium uppercase tracking-[0.14em] text-white/60">
          Live at elka.com.ng
        </span>
      </div>
    </div>

    {/* Project information */}
    <div className="flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center md:p-8">
      <div>
        <p className="text-[0.58rem] font-medium uppercase tracking-[0.15em] text-gold/65">
          Islamic school website
        </p>

        <h3 className="mt-3 text-2xl font-light tracking-[-0.035em] text-ivory md:text-3xl">
          EL-KA
        </h3>

        <p className="mt-3 max-w-xl text-sm font-light leading-7 text-white/55">
          A live website project by Alfirdaus Technologies. Explore the
          finished experience directly on the school&apos;s domain.
        </p>
      </div>

      <span className="inline-flex shrink-0 items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.13em] text-gold">
        Visit live website

        <span
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        >
          ↗
        </span>
      </span>
    </div>
  </div>
</a>

          <p className="mt-5 text-[0.6rem] leading-5 text-white/55">
            External link. The live site opens in a new browser tab.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Our approach</p>

              <h2 className="mt-5 max-w-md text-3xl font-light leading-tight tracking-[-0.04em] text-ivory md:text-4xl">
                We start with the school, not a template.
              </h2>
            </div>

            <div className="border-t border-white/[0.07]">
              {[
                [
                  "01",
                  "Understand",
                  "Learn about the school, its programmes, audience, identity, and goals.",
                ],
                [
                  "02",
                  "Structure",
                  "Organize the information around what parents, students, and the community need to find.",
                ],
                [
                  "03",
                  "Design & build",
                  "Create the interface and develop a responsive, accessible, and technically sound website.",
                ],
                [
                  "04",
                  "Launch",
                  "Prepare the site for its domain, search visibility, performance, and real-world use.",
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="grid gap-4 border-b border-white/[0.07] py-7 sm:grid-cols-[4rem_0.7fr_1.3fr]"
                >
                  <span className="font-mono text-[0.6rem] text-gold/50">
                    {number}
                  </span>

                  <h3 className="text-sm font-medium text-ivory">{title}</h3>

                  <p className="text-[0.78rem] font-light leading-6 text-white/55">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] bg-emerald-dark/20">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">Your school, online</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                Give your school a digital presence that actually represents
                it.
              </h2>
            </div>

            <Link
              href="/contact?interest=school-website"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Discuss your website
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