import type { Metadata } from "next";
import Link from "next/link";
import PreviewVideo from "@/components/work/PreviewVideo";
import { getProject } from "@/lib/projects";

export const metadata: Metadata = {
  title: { absolute: "3D Websites and AI-Powered Stores | Alfirdaus Technologies" },
  description:
    "Cinematic 3D websites and online stores with AI assistants for car dealers, real estate firms, watchmakers and gadget retailers.",
  alternates: { canonical: "/solutions/flagship-websites" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Flagship Websites and AI-Powered Stores | Alfirdaus Technologies",
    description:
      "Cinematic 3D websites and online stores with AI assistants, built for businesses that want to stand out.",
    url: "/solutions/flagship-websites",
  },
};

const offers = [
  {
    title: "Cinematic 3D websites",
    text: "Immersive, interactive sites that present your vehicles, properties or timepieces the way they deserve to be seen.",
    slugs: ["md-cars", "emkvy"],
  },
  {
    title: "Stores with an AI assistant",
    text: "An online store where an AI assistant helps customers choose products and answers their questions, so you do not have to answer every message yourself.",
    slugs: ["as-salafi-gadgets", "md-cars"],
  },
  {
    title: "Booking and listings",
    text: "Property listings, appointment bookings and service reservations, managed from your own dashboard.",
    slugs: ["janzem", "london-watchmaker"],
  },
];

export default function FlagshipWebsitesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-36 pb-20 sm:pt-44">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(55% 60% at 75% 0%, var(--gold-glow), transparent 70%)",
          }}
        />
        <div className="site-container rise-group relative">
          <p className="eyebrow">For businesses</p>
          <h1 className="text-balance mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[1.02] tracking-[-0.05em] text-ivory">
            Websites that feel like <span className="gold-text">your brand.</span>
          </h1>
          <p className="text-pretty mt-7 max-w-2xl text-base font-light leading-8 text-white/75 sm:text-lg">
            Flagship 3D websites and online stores for car dealers, real estate
            businesses, watchmakers and gadget retailers, with AI assistants
            that keep customers engaged while you focus on the business.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact?interest=flagship-website"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-7 text-[0.78rem] font-semibold text-black transition-all duration-200 hover:shadow-[0_10px_40px_rgba(201,160,61,0.18)]"
            >
              Start your project
            </Link>
            <Link
              href="/work"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] px-7 text-[0.78rem] font-medium text-ivory transition-colors hover:border-white/30 hover:bg-white/[0.07]"
            >
              See our work
            </Link>
          </div>
        </div>
      </section>

      {offers.map((offer) => {
        const items = offer.slugs
          .map((s) => getProject(s))
          .filter((p): p is NonNullable<typeof p> => Boolean(p));

        return (
          <section
            key={offer.title}
            className="border-b border-white/[0.08] section-space"
          >
            <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <h2 className="text-balance text-[clamp(1.8rem,3.4vw,2.8rem)] font-light leading-[1.1] tracking-[-0.03em] text-ivory">
                  {offer.title}
                </h2>
                <p className="text-pretty mt-5 text-sm leading-7 text-muted">
                  {offer.text}
                </p>
              </div>

              <ul className="grid gap-5 sm:grid-cols-2">
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/work/${p.slug}`}
                      className="group block overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
                    >
                      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-emerald-dark via-ink-raised to-ink">
                        {p.video && <PreviewVideo slug={p.slug} />}
                      </div>
                      <div className="p-4">
                        <p className="font-semibold text-ivory">{p.name}</p>
                        <p className="mt-1 text-xs leading-5 text-muted">{p.short}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="py-20">
        <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="text-balance max-w-xl text-2xl font-light text-ivory sm:text-3xl">
            Tell us about your business and we will show you what is possible.
          </h2>
          <Link
            href="/contact?interest=flagship-website"
            className="rounded-full border border-gold/50 bg-gold/[0.08] px-7 py-3 text-sm font-semibold text-gold-light transition-all duration-200 hover:border-gold/80 hover:bg-gold/[0.16]"
          >
            Start your project
          </Link>
        </div>
      </section>
    </>
  );
}
