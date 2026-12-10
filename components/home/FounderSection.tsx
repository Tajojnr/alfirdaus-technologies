import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import FounderPhoto from "@/components/home/FounderPhoto";
import JsonLd from "@/components/seo/JsonLd";
import {
  FOUNDER_NAME,
  FOUNDER_TITLE,
  PORTFOLIO_URL,
  founderPersonLd,
} from "@/lib/founder";

const quote =
  "Technology should not exist merely to impress; it should exist to solve, simplify, and create lasting value.";

export default function FounderSection() {
  return (
    <section className="border-b border-white/[0.08]">
      <JsonLd data={founderPersonLd} />

      <div className="site-container section-space">
        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <FounderPhoto />
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="text-balance mt-4 text-[clamp(2.2rem,4.2vw,4rem)] font-light leading-[1.06] tracking-[-0.04em] text-ivory">
              {FOUNDER_NAME}
            </h2>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-gold-light">
              {FOUNDER_TITLE}
            </p>

            <p className="text-pretty mt-8 max-w-2xl text-base font-light leading-8 text-white/75">
              Muhammad Jauwad Tajuddeen is a Nigerian software developer,
              entrepreneur, and technology enthusiast passionate about building
              practical digital solutions that solve real-world problems. With a
              background in computer applications and hands-on experience in
              modern software development, he founded Alfirdaus Technologies to
              make technology more accessible, purposeful, and impactful for
              businesses and institutions.
            </p>

            <blockquote className="mt-8 max-w-2xl border-l-2 border-gold/60 pl-6">
              <p className="text-balance text-xl font-light leading-8 text-ivory">
                &ldquo;{quote}&rdquo;
              </p>
            </blockquote>

            <p className="mt-6 text-sm tracking-wide text-muted">
              Build with purpose. Innovate with intention. Deliver lasting value.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/founder"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-6 text-[0.8rem] font-semibold text-black"
              >
                Full profile
              </Link>
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] px-6 text-[0.8rem] font-medium text-ivory hover:border-white/30 hover:bg-white/[0.07]"
              >
                Developer portfolio
                <span className="ml-3 text-gold" aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
