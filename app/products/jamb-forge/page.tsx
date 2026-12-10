import type { Metadata } from "next";
import Link from "next/link";
import ProductScreenshot from "@/components/product/ProductScreenshot";
import JsonLd from "@/components/seo/JsonLd";

const jambForgeSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://alfirdaus.com.ng/products/jamb-forge#software",
  name: "Alfirdaus JAMB Forge",
  url: "https://alfirdaus.com.ng/products/jamb-forge",
  description:
    "An independent educational preparation platform with structured question practice, mock examinations, and performance visibility for students preparing for JAMB.",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  publisher: {
    "@id": "https://alfirdaus.com.ng/#organization",
  },
};

export const metadata: Metadata = {
  title: "JAMB Forge | Structured JAMB Preparation Platform",
  description:
    "Prepare for JAMB with structured questions, full mock examinations, performance tracking, and focused practice. Alfirdaus JAMB Forge Version 2.0 is coming soon.",
  alternates: {
    canonical: "/products/jamb-forge",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Alfirdaus JAMB Forge | Prepare With Purpose",
    description:
      "Structured JAMB preparation designed to help students practise with direction and understand their progress.",
    url: "/products/jamb-forge",
  },
};

const principles = [
  {
    number: "01",
    title: "Structured preparation",
    text: "Move beyond answering random questions by giving preparation a clearer path and rhythm.",
  },
  {
    number: "02",
    title: "Purposeful practice",
    text: "Use questions as part of a learning process rather than treating every session as an isolated test.",
  },
  {
    number: "03",
    title: "Visible progress",
    text: "Give students a clearer picture of performance, consistency, and areas that may require more attention.",
  },
];

const versionTwoAreas = [
  {
    number: "V2.01",
    title: "A more focused student experience",
  },
  {
    number: "V2.02",
    title: "Improved practice workflows",
  },
  {
    number: "V2.03",
    title: "Clearer performance visibility",
  },
  {
    number: "V2.04",
    title: "Better preparation structure",
  },
];

export default function JambForgePage() {
  return (
    <>
      <JsonLd data={jambForgeSoftwareSchema} />
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        </div>

        <div className="site-container relative flex min-h-[calc(100vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Hero copy */}
            <div>
              <div className="mb-7 flex flex-wrap items-center gap-4">
                <p className="eyebrow">Alfirdaus JAMB Forge</p>

                <span className="rounded-full border border-gold/20 bg-gold/[0.06] px-3 py-1 text-[0.56rem] font-medium uppercase tracking-[0.13em] text-gold">
                  Version 2.0 coming soon
                </span>
              </div>

              <h1 className="text-balance text-[clamp(3rem,5.8vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
                Prepare with purpose.
                <br />
                <span className="gold-text">
                  Practice with direction.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base font-light leading-8 text-white/50 md:text-[1.05rem]">
                JAMB Forge brings structured questions, mock examinations, and
                performance visibility into a focused preparation experience
                designed to help students study with greater direction.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact?interest=jamb-forge"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-6 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
                >
                  Get Version 2.0 updates
                </Link>

                <a
                  href="#inside-forge"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.02] px-6 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
                >
                  Explore the product
                  <span className="ml-3 text-gold" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            {/* Real Version 1 interface */}
            <div className="relative">

              <div className="relative">
                <ProductScreenshot
                  src="/products/jamb-forge/student-dashboard-v1.png"
                  alt="Alfirdaus JAMB Forge Version 1 student dashboard showing preparation and performance information"
                  label="JAMB Forge · Version 1 interface"
                  priority
                />

                <div className="absolute -bottom-6 -left-5 hidden max-w-xs border border-gold/20 bg-[#0d1510]/95 px-5 py-4 shadow-xl shadow-black/30 backdrop-blur-md md:block">
                  <p className="text-[0.55rem] font-medium uppercase tracking-[0.14em] text-gold">
                    Real product
                  </p>

                  <p className="mt-2 text-sm font-light leading-6 text-ivory">
                    Version 1 laid the foundation. Version 2.0 is the next
                    chapter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="eyebrow">The challenge</p>

              <h2 className="mt-5 max-w-lg text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Access to questions is not the same as having a preparation
                strategy.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base font-light leading-8 text-white/55">
                Students can have textbooks, past questions, and digital
                resources and still struggle to prepare consistently. The
                missing piece is often structure: knowing how to practise,
                understanding performance, and seeing where improvement is
                needed.
              </p>

              <div className="mt-11 border-t border-white/[0.07]">
                {principles.map((principle) => (
                  <article
                    key={principle.number}
                    className="grid gap-4 border-b border-white/[0.07] py-7 md:grid-cols-[4rem_0.9fr_1.2fr]"
                  >
                    <span className="font-mono text-[0.62rem] text-gold/50">
                      {principle.number}
                    </span>

                    <h3 className="text-sm font-medium text-ivory">
                      {principle.title}
                    </h3>

                    <p className="text-[0.78rem] font-light leading-6 text-white/55">
                      {principle.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Questions */}
      <section id="inside-forge" className="scroll-mt-24 bg-ink">
        <div className="site-container section-space">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Structured practice</p>
            </div>

            <div>
              <h2 className="max-w-3xl text-[clamp(2.3rem,4.5vw,4.3rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
                Practice should be part of a system,{" "}
                <span className="text-white/55">
                  not a collection of random attempts.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm font-light leading-7 text-white/55">
                JAMB Forge Version 1 already provided structured question
                workflows designed to give students a clearer preparation
                environment.
              </p>
            </div>
          </div>

          <ProductScreenshot
            src="/products/jamb-forge/structured-questions.png"
            alt="Alfirdaus JAMB Forge Version 1 structured question practice interface"
            label="Structured questions · Version 1"
          />
        </div>
      </section>

      {/* Full Mock */}
      <section className="border-t border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid items-center gap-14 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="eyebrow">Full mock practice</p>

              <h2 className="mt-5 max-w-lg text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Move from practice sessions to a fuller examination experience.
              </h2>

              <p className="mt-6 max-w-md text-sm font-light leading-7 text-white/55">
                Full mock sessions give students another preparation mode:
                moving through a broader set of questions in a more complete
                testing experience.
              </p>
            </div>

            <ProductScreenshot
              src="/products/jamb-forge/full-jamb-mock.png"
              alt="Alfirdaus JAMB Forge Version 1 full JAMB mock examination interface"
              label="Full mock · Version 1"
            />
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="border-t border-white/[0.06] bg-ink">
        <div className="site-container section-space">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow">Progress & motivation</p>

            <h2 className="mt-5 text-[clamp(2.3rem,4.5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.045em] text-ivory">
              Preparation can also create{" "}
              <span className="text-white/55">healthy motivation.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm font-light leading-7 text-white/55">
              Version 1 included leaderboard functionality that allowed
              performance to become visible within the learning experience.
            </p>
          </div>

          <ProductScreenshot
            src="/products/jamb-forge/leaderboard.png"
            alt="Alfirdaus JAMB Forge Version 1 student leaderboard interface"
            label="Leaderboard · Version 1"
          />
        </div>
      </section>

      {/* Version 2 */}
      <section
        id="version-2"
        className="scroll-mt-24 border-y border-white/[0.06] bg-emerald-dark/20"
      >
        <div className="site-container section-space">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="inline-flex rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold">
                Version 2.0
              </span>

              <h2 className="mt-7 max-w-lg text-[clamp(2.4rem,4.5vw,4.5rem)] font-light leading-[1.06] tracking-[-0.045em] text-ivory">
                The next version of Forge is almost here.
              </h2>

              <p className="mt-7 max-w-lg text-sm font-light leading-7 text-white/55">
                The interfaces above show real functionality from Version 1.
                Version 2.0 is being upgraded around a more deliberate,
                refined preparation experience.
              </p>

              <p className="mt-4 max-w-lg text-sm font-light leading-7 text-white/55">
                We&apos;ll publish the complete Version 2.0 feature set and new
                interface when the release is ready.
              </p>
            </div>

            <div className="grid border-t border-white/[0.07] sm:grid-cols-2">
              {versionTwoAreas.map((item, index) => (
                <article
                  key={item.number}
                  className={`min-h-52 border-b border-white/[0.07] p-7 ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  }`}
                >
                  <span className="font-mono text-[0.6rem] text-gold/45">
                    {item.number}
                  </span>

                  <h3 className="mt-10 max-w-xs text-lg font-medium leading-7 text-ivory">
                    {item.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ink-soft">
        <div className="site-container py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="eyebrow">The idea behind Forge</p>

            <blockquote className="mt-7 text-balance text-[clamp(2.2rem,4.5vw,4.4rem)] font-light leading-[1.1] tracking-[-0.045em] text-ivory">
              A student should know more than whether an answer was{" "}
              <span className="text-gold">right or wrong.</span>
            </blockquote>

            <p className="mt-8 max-w-2xl text-sm font-light leading-8 text-white/55">
              Good preparation also means understanding patterns, identifying
              weak areas, building consistency, and approaching practice with
              greater direction.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] bg-ink">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">Version 2.0</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                Be among the first to know when the new Forge goes live.
              </h2>

              <p className="mt-5 max-w-xl text-sm font-light leading-7 text-white/55">
                Register your interest and we&apos;ll have a clear place to
                direct students and institutions when Version 2.0 is ready.
              </p>
            </div>

            <Link
              href="/contact?interest=jamb-forge"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Get release updates
              <span className="ml-3" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <p className="mt-12 border-t border-white/[0.06] pt-5 text-[0.58rem] leading-5 text-white/55">
            JAMB Forge is an independent educational preparation product by
            Alfirdaus Technologies Limited. It is not affiliated with or
            endorsed by the Joint Admissions and Matriculation Board (JAMB).
          </p>
        </div>
      </section>
    </>
  );
}