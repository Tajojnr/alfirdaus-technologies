"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="flex min-h-[80vh] items-center pt-32 pb-20">
      <div className="site-container">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="text-balance mt-5 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.05] tracking-[-0.04em] text-ivory">
          We could not load this page.
        </h1>
        <p className="mt-6 max-w-xl text-base font-light leading-8 text-white/75">
          Please try again. If it keeps happening, message us on WhatsApp and we
          will sort it out.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-7 text-[0.78rem] font-semibold text-black"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
