import type { Metadata } from "next";
import Link from "next/link";
import ContactFlow from "@/components/contact/ContactFlow";

export const metadata: Metadata = {
  title: { absolute: "Contact Alfirdaus Technologies" },
  description:
    "Talk to Alfirdaus Technologies about school management systems, Hifz software, flagship websites and stores, or custom software.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: { absolute: "Contact Alfirdaus Technologies" },
    description:
      "Answer a few quick questions and we will prepare your message.",
    url: "/contact",
  },
};

const WHATSAPP_NUMBER = "2348142962299";

type ContactPageProps = {
  searchParams: Promise<{ interest?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { interest } = await searchParams;

  return (
    <>
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="site-container">
          <div className="rise-group">
            <p className="eyebrow">Contact</p>
            <h1 className="text-balance mt-5 max-w-4xl text-[clamp(2.6rem,6.5vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
              Let’s start a conversation.
            </h1>
            <p className="text-pretty mt-6 max-w-xl text-base font-light leading-8 text-white/70 md:text-[1.05rem]">
              Answer a few quick questions and we will prepare your message.
              Nothing is sent until you tap WhatsApp.
            </p>
          </div>

          <div className="mt-12">
            <ContactFlow interest={interest} />
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] bg-ink-soft">
        <div className="site-container grid gap-10 py-16 md:grid-cols-[1fr_1fr] md:py-20">
          <div>
            <p className="eyebrow">Prefer to talk directly?</p>
            <p className="text-pretty mt-4 max-w-md text-xl font-light leading-8 text-ivory">
              You do not need a formal proposal. A clear explanation of the
              challenge is enough to begin.
            </p>
          </div>

          <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <div className="flex items-center justify-between py-5">
              <dt className="text-sm text-muted">WhatsApp</dt>
              <dd>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ivory hover:text-gold-light"
                >
                  +234 814 296 2299
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between py-5">
              <dt className="text-sm text-muted">Based in</dt>
              <dd className="text-sm text-ivory">Nigeria</dd>
            </div>
            <div className="flex items-center justify-between py-5">
              <dt className="text-sm text-muted">Response</dt>
              <dd className="text-sm text-ivory">Usually within a few hours</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-white/[0.08]">
        <div className="site-container flex flex-col justify-between gap-6 py-14 md:flex-row md:items-center">
          <p className="text-xl font-light text-ivory">Still exploring? See what we have built.</p>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/[0.16] px-6 text-[0.75rem] font-medium text-ivory hover:bg-white/[0.06]"
          >
            Browse our work <span className="ml-3 text-gold" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
