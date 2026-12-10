import type { Metadata } from "next";
import Link from "next/link";
import HeroMark from "@/components/home/HeroMark";
import HeroShowcase from "@/components/home/HeroShowcase";
import FounderSection from "@/components/home/FounderSection";
import GallerySection from "@/components/home/GallerySection";
import HomePaths from "@/components/home/HomePaths";
import TrustStrip from "@/components/home/TrustStrip";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden border-b border-white/[0.08] pb-16 pt-28 sm:pb-28 sm:pt-44">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="order-2 lg:order-1">
              <div className="rise-group">
                <p className="eyebrow">Alfirdaus Technologies</p>

                <h1 className="text-balance mt-5 max-w-5xl text-[clamp(2.6rem,11.5vw,3.6rem)] font-light leading-[0.98] tracking-[-0.05em] text-ivory sm:mt-6 sm:text-[clamp(3.6rem,8vw,6rem)] lg:text-[clamp(3.4rem,5.6vw,5.6rem)]">
                  Premium software,{" "}
                  <span className="text-gold-light">built around you.</span>
                </h1>

                <p className="text-pretty mt-6 max-w-2xl text-base font-light leading-7 text-white/70 sm:mt-8 sm:text-lg sm:leading-8">
                  School management systems, 3D websites and online stores for
                  people who expect more. Built in Nigeria.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
                  <Link
                    href="/work"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-7 text-[0.8rem] font-semibold text-black"
                  >
                    See our work
                  </Link>
                  <Link
                    href="/products/sms"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] px-7 text-[0.8rem] font-medium text-ivory hover:border-white/30 hover:bg-white/[0.07]"
                  >
                    Explore Alfirdaus SMS
                    <span className="ml-3 text-gold" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <HeroMark />
            </div>
          </div>

          <HeroShowcase />
        </div>
      </section>

      <TrustStrip />

      <HomePaths />

      {/* Why Alfirdaus */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            <div>
              <p className="eyebrow">Why Alfirdaus</p>

              <div className="mt-6 h-px w-12 bg-emerald-light" />

              <p className="mt-6 max-w-xs text-sm font-light leading-7 text-white/65">
                Our approach did not begin in a boardroom. It began with the
                everyday realities of teaching, administration, and Islamic
                education.
              </p>
            </div>

            <div>
              <h2 className="text-balance max-w-4xl text-[clamp(2.4rem,4.5vw,4.6rem)] font-light leading-[1.06] tracking-[-0.045em] text-ivory">
                We understand the problem because{" "}
                <span className="text-white/65">we&apos;ve lived it.</span>
              </h2>

              <p className="mt-8 max-w-2xl text-[1rem] font-light leading-8 text-white/65">
                Before Alfirdaus was a technology company, its founder was
                teaching Qur&apos;an. Years spent in classrooms and school
                administration revealed where conventional tools fall short,
                and where thoughtful technology can make a real difference.
              </p>

              <div className="mt-14 grid border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08]">
                {[
                  {
                    number: "01",
                    title: "Teacher",
                    text: "Understanding the classroom, students, and the daily work behind Qur'an education.",
                  },
                  {
                    number: "02",
                    title: "Administrator",
                    text: "Experiencing the operational challenges schools manage behind the scenes.",
                  },
                  {
                    number: "03",
                    title: "Technologist",
                    text: "Turning those experiences into practical systems built around real workflows.",
                  },
                ].map((item) => (
                  <article
                    key={item.number}
                    className="group border-b border-white/[0.08] py-7 last:border-b-0 sm:border-b-0 sm:px-7 sm:first:pl-0 sm:last:pr-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.62rem] font-medium text-gold">
                        {item.number}
                      </span>

                      <span
                        className="h-px w-5 bg-white/20 transition-all duration-300 group-hover:w-8 group-hover:bg-gold/70"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-8 text-lg font-medium tracking-[-0.025em] text-ivory">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[0.78rem] font-light leading-6 text-white/65">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/our-story"
                  className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-white/70 transition-colors hover:text-ivory"
                >
                  Discover our story

                  <span
                    className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FounderSection />

      <GallerySection limit={4} />
    </>
  );
}