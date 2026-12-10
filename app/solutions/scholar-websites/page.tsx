import type { Metadata } from "next";
import Link from "next/link";
import ProductScreenshot from "@/components/product/ProductScreenshot";
import JsonLd from "@/components/seo/JsonLd";

const scholarWebsiteServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://alfirdaus.com.ng/solutions/scholar-websites#service",
  name: "Website Design for Scholars, Professors and Educators",
  url: "https://alfirdaus.com.ng/solutions/scholar-websites",
  description:
    "Professional websites for scholars, professors, researchers, authors, and educators to organize books, publications, research, lectures, articles, and academic work.",
  provider: {
    "@id": "https://alfirdaus.com.ng/#organization",
  },
};

export const metadata: Metadata = {
  title: "Websites for Islamic Scholars, Professors & Educators",
  description:
    "Professional websites for Islamic scholars, professors, researchers, and educators to organize publications, books, lectures, research, articles, and academic work.",
  alternates: {
    canonical: "/solutions/scholar-websites",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Scholar & Professor Websites | Alfirdaus Technologies",
    description:
      "Give your knowledge a professional digital home for publications, books, research, lectures, articles, and educational work.",
    url: "/solutions/scholar-websites",
  },
};

const contentAreas = [
  {
    number: "01",
    title: "Biography",
    text: "Present an accurate professional and scholarly biography in one authoritative location.",
  },
  {
    number: "02",
    title: "Books",
    text: "Organize authored books and important written works so readers can discover and access them more easily.",
  },
  {
    number: "03",
    title: "Research",
    text: "Create a structured home for academic research, papers, publications, and areas of scholarly interest.",
  },
  {
    number: "04",
    title: "Articles",
    text: "Publish essays, reflections, educational material, and other written contributions.",
  },
  {
    number: "05",
    title: "Lectures",
    text: "Bring recorded lectures, lessons, seminars, and educational media together instead of scattering them across platforms.",
  },
  {
    number: "06",
    title: "Events & contact",
    text: "Provide reliable information about speaking engagements, academic activities, and appropriate ways to make contact.",
  },
];

const audiences = [
  "Islamic scholars",
  "University professors",
  "Researchers",
  "Authors",
  "Arabic educators",
  "Islamic Studies educators",
];

const approach = [
  {
    number: "01",
    title: "Understand the body of work",
    text: "Identify the publications, research, lectures, books, biography, and other material that needs a home.",
  },
  {
    number: "02",
    title: "Create the information structure",
    text: "Organize the material so visitors can find knowledge logically instead of navigating a digital filing cabinet.",
  },
  {
    number: "03",
    title: "Design the experience",
    text: "Create a professional visual system appropriate to the scholar, institution, subject, and audience.",
  },
  {
    number: "04",
    title: "Build for the long term",
    text: "Develop a website that can grow as new publications, lectures, events, and resources are added.",
  },
];

export default function ScholarWebsitesPage() {
  return (
    <>
      <JsonLd data={scholarWebsiteServiceSchema} />
      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative flex min-h-[calc(88vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="eyebrow">Scholar & professor websites</p>

              <h1 className="text-balance mt-7 max-w-5xl text-[clamp(3.2rem,6.2vw,6.2rem)] font-light leading-[0.97] tracking-[-0.06em] text-ivory">
                Give your knowledge{" "}
                <span className="gold-text">a digital home.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base font-light leading-8 text-white/55 md:text-[1.05rem]">
                Professional websites for scholars, professors, researchers,
                authors, and educators who need one reliable place for their
                biography, publications, books, research, lectures, and work.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact?interest=scholar-website"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
                >
                  Discuss your website
                </Link>

                <a
                  href="#live-demo"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] px-7 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
                >
                  Explore live demo
                  <span className="ml-3 text-gold" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            {/* Knowledge archive visual */}
            <div className="relative hidden lg:block">

              <div className="relative border border-white/[0.08] bg-[#0a100c]/95 p-8">
                <div className="border-b border-white/[0.06] pb-6">
                  <p className="text-[0.55rem] font-medium uppercase tracking-[0.16em] text-gold/65">
                    Digital scholarly archive
                  </p>

                  <h2 className="mt-4 text-2xl font-light tracking-[-0.035em] text-ivory">
                    One authoritative home
                  </h2>
                </div>

                <div className="py-7">
                  {[
                    ["Biography", "The person behind the work"],
                    ["Books", "Published and authored works"],
                    ["Research", "Academic publications and interests"],
                    ["Lectures", "Lessons, talks, and recorded knowledge"],
                  ].map(([title, text], index) => (
                    <div
                      key={title}
                      className={`flex items-center justify-between gap-8 py-4 ${
                        index !== 0 ? "border-t border-white/[0.05]" : ""
                      }`}
                    >
                      <div>
                        <p className="text-sm text-white/60">{title}</p>
                        <p className="mt-1 text-[0.55rem] text-white/55">
                          {text}
                        </p>
                      </div>

                      <span className="text-gold/50" aria-hidden="true">
                        →
                      </span>
                    </div>
                  ))}
                </div>

                <p className="border-t border-white/[0.06] pt-5 text-[0.58rem] leading-5 text-white/55">
                  A structure designed around knowledge rather than a generic
                  personal profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div>
              <p className="eyebrow">The problem</p>
            </div>

            <div>
              <h2 className="max-w-4xl text-[clamp(2.3rem,4.5vw,4.4rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
                Years of knowledge can end up{" "}
                <span className="text-white/55">
                  scattered across the internet.
                </span>
              </h2>

              <p className="mt-8 max-w-2xl text-base font-light leading-8 text-white/55">
                A book may be listed on one platform, lectures uploaded
                somewhere else, research hosted by an institution, and
                biographical information repeated inconsistently across
                different websites.
              </p>

              <p className="mt-5 max-w-2xl text-sm font-light leading-7 text-white/55">
                A personal scholarly website does not need to replace those
                platforms. It can become the authoritative home that connects
                them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content structure */}
      <section
        id="what-it-can-hold"
        className="scroll-mt-24 bg-ink"
      >
        <div className="site-container section-space">
          <div className="mb-14 max-w-3xl">
            <p className="eyebrow">What it can hold</p>

            <h2 className="mt-5 text-[clamp(2.3rem,4.5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
              Organize the work around{" "}
              <span className="text-white/55">the knowledge itself.</span>
            </h2>
          </div>

          <div className="grid border-t border-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {contentAreas.map((item, index) => (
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

      {/* Live demonstration */}
      <section
        id="live-demo"
        className="scroll-mt-24 border-y border-white/[0.06] bg-ink-soft"
      >
        <div className="site-container section-space">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Live demonstration</p>

              <span className="mt-5 inline-flex rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2 text-[0.56rem] font-medium uppercase tracking-[0.14em] text-gold">
                Fictional portfolio
              </span>
            </div>

            <div>
              <h2 className="max-w-3xl text-[clamp(2.3rem,4.5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
                See what a scholar&apos;s{" "}
                <span className="text-white/55">
                  digital home can become.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm font-light leading-7 text-white/55">
                We created a fictional Arabic professor portfolio to
                demonstrate how biography, books, academic work, and knowledge
                can be brought together in one professional online experience.
              </p>
            </div>
          </div>

          <a
            href="https://prof-portfolio-red.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            aria-label="Open the fictional Arabic professor portfolio demonstration in a new tab"
          >
            <div className="relative">

              <ProductScreenshot
                src="/portfolio/scholar/scholar-portfolio-demo.png"
                alt="Fictional Arabic professor portfolio website demonstration designed by Alfirdaus Technologies"
                label="Professor portfolio · Live demonstration"
              />

              <div className="relative mt-5 flex flex-col justify-between gap-5 border border-white/[0.07] bg-white/[0.018] p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium text-ivory">
                    Arabic Professor Portfolio
                  </p>

                  <p className="mt-1 text-[0.65rem] text-white/55">
                    Demonstration project · Fictional person and content
                  </p>
                </div>

                <span className="inline-flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.13em] text-gold">
                  Explore live demo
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

          <p className="mt-5 max-w-3xl text-[0.6rem] leading-5 text-white/55">
            This demonstration uses a fictional professor, fictional
            publications, and fictional biographical information. It is
            presented solely as an example of Alfirdaus Technologies&apos;
            website design and development capability.
          </p>
        </div>
      </section>

      {/* Audience */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Who it is for</p>

              <h2 className="mt-5 max-w-md text-3xl font-light leading-tight tracking-[-0.04em] text-ivory md:text-4xl">
                Built around serious educational and scholarly work.
              </h2>
            </div>

            <div className="grid grid-cols-1 border-t border-white/[0.07] sm:grid-cols-2">
              {audiences.map((audience, index) => (
                <div
                  key={audience}
                  className={`flex min-h-28 items-center border-b border-white/[0.07] p-6 ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  }`}
                >
                  <span className="mr-5 font-mono text-[0.58rem] text-gold/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm font-medium text-white/65">
                    {audience}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preservation */}
      <section className="border-y border-white/[0.06] bg-emerald-dark/20">
        <div className="site-container py-20 md:py-28">
          <div className="max-w-5xl">
            <p className="eyebrow">More than presentation</p>

            <blockquote className="mt-7 text-balance text-[clamp(2.3rem,4.7vw,4.6rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
              A website can help knowledge become easier to{" "}
              <span className="text-gold">
                discover, access, and preserve.
              </span>
            </blockquote>

            <p className="mt-8 max-w-2xl text-sm font-light leading-8 text-white/55">
              The value is not simply having a professional profile. A
              thoughtfully structured digital home can make years of scholarly
              work more accessible to students, researchers, readers, and
              future audiences.
            </p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-ink">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Our approach</p>

              <p className="mt-6 max-w-sm text-sm font-light leading-7 text-white/55">
                The website should reflect the body of work rather than force
                every scholar into the same template.
              </p>
            </div>

            <div className="border-t border-white/[0.07]">
              {approach.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-4 border-b border-white/[0.07] py-7 sm:grid-cols-[4rem_0.8fr_1.2fr]"
                >
                  <span className="font-mono text-[0.6rem] text-gold/50">
                    {item.number}
                  </span>

                  <h3 className="text-sm font-medium text-ivory">
                    {item.title}
                  </h3>

                  <p className="text-[0.78rem] font-light leading-6 text-white/55">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] bg-ink-soft">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">Your digital home</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                Bring your work together in one professional place.
              </h2>

              <p className="mt-5 max-w-xl text-sm font-light leading-7 text-white/55">
                Tell us about the knowledge, publications, and educational work
                you want your website to organize.
              </p>
            </div>

            <Link
              href="/contact?interest=scholar-website"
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