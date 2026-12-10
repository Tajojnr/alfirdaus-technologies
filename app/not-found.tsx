import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-32 pb-20">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(55% 60% at 70% 0%, var(--gold-glow), transparent 70%)",
        }}
      />
      <div className="site-container rise-group relative">
        <p className="eyebrow">Error 404</p>
        <h1 className="text-balance mt-5 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.04] tracking-[-0.05em] text-ivory">
          This page <span className="gold-text">does not exist.</span>
        </h1>
        <p className="text-pretty mt-6 max-w-xl text-base font-light leading-8 text-white/75">
          The link may be old or mistyped. Here is where you can go next.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-7 text-[0.78rem] font-semibold text-black"
          >
            Back to home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] px-7 text-[0.78rem] font-medium text-ivory hover:border-white/30 hover:bg-white/[0.07]"
          >
            See our work
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] px-7 text-[0.78rem] font-medium text-ivory hover:border-white/30 hover:bg-white/[0.07]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
