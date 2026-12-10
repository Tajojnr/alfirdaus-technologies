import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const paths = [
  {
    eyebrow: "For schools",
    title: "Alfirdaus SMS",
    badge: "Launching soon",
    text: "One system for everything your school needs, from hostels and attendance to results and Tahfeez, built around your school. Pay once. The software is yours.",
    href: "/products/sms",
    cta: "Explore Alfirdaus SMS",
    note: "Tahfeez-only school? See the standalone Hifz system.",
    noteHref: "/products/hifz",
  },
  {
    eyebrow: "For businesses",
    title: "Flagship websites and stores",
    badge: "Live work",
    text: "Cinematic 3D websites and online stores with AI assistants, for car dealers, real estate firms, watchmakers and gadget retailers.",
    href: "/solutions/flagship-websites",
    cta: "See flagship websites",
    note: "Browse every project we have shipped.",
    noteHref: "/work",
  },
];

export default function HomePaths() {
  return (
    <section className="border-b border-white/[0.08]">
      <div className="site-container section-space">
        <p className="eyebrow">What we build</p>
        <h2 className="text-balance mt-4 max-w-3xl text-[clamp(2rem,4vw,3.6rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
          Two kinds of work, one standard of craft.
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {paths.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
            <article className="group card-lift relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-soft p-8 sm:p-10">
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow">{p.eyebrow}</p>
                  <span className="rounded-full border border-gold/40 px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {p.badge}
                  </span>
                </div>
                <h3 className="mt-6 text-3xl font-light tracking-tight text-ivory">
                  {p.title}
                </h3>
                <p className="text-pretty mt-4 max-w-md text-[0.95rem] font-light leading-7 text-white/70">
                  {p.text}
                </p>
                <Link
                  href={p.href}
                  className="mt-8 inline-flex min-h-12 items-center rounded-full border border-gold/50 bg-gold/[0.08] px-6 text-[0.78rem] font-semibold text-gold-light transition-all duration-200 hover:border-gold/80 hover:bg-gold/[0.16]"
                >
                  {p.cta} <span className="ml-3" aria-hidden="true">→</span>
                </Link>
                <p className="mt-5 text-sm text-muted">
                  <Link href={p.noteHref} className="underline-offset-4 hover:text-gold-light hover:underline">
                    {p.note}
                  </Link>
                </p>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
