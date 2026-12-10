import type { Metadata } from "next";
import Link from "next/link";
import FounderPhoto from "@/components/home/FounderPhoto";
import JsonLd from "@/components/seo/JsonLd";
import {
  FOUNDER_NAME,
  FOUNDER_TITLE,
  PORTFOLIO_URL,
  SITE_URL,
  founderPerson,
} from "@/lib/founder";

const title = `${FOUNDER_NAME} | Founder & Software Developer`;
const description =
  "Muhammad Jauwad Tajuddeen is a Nigerian software developer and the founder of Alfirdaus Technologies Limited, building school management systems, Hifz software and premium websites.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/founder" },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/founder",
    images: [
      {
        url: "/founder/jauwad.jpg",
        width: 853,
        height: 1280,
        alt: `${FOUNDER_NAME}, founder of Alfirdaus Technologies`,
      },
    ],
  },
};

const profilePage = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/founder#profile`,
      url: `${SITE_URL}/founder`,
      name: title,
      description,
      inLanguage: "en-NG",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": founderPerson["@id"] },
    },
    founderPerson,
  ],
};

const links = [
  {
    label: "Developer portfolio",
    note: "Projects and technical work",
    href: PORTFOLIO_URL,
    external: true,
  },
  {
    label: "Alfirdaus Technologies",
    note: "The company he founded",
    href: "/",
    external: false,
  },
  {
    label: "Our story",
    note: "From the Qur'an classroom to software",
    href: "/our-story",
    external: false,
  },
  {
    label: "Contact",
    note: "Start a project",
    href: "/contact",
    external: false,
  },
];

export default function FounderPage() {
  return (
    <>
      <JsonLd data={profilePage} />

      <section className="border-b border-white/[0.08] pb-16 pt-28 sm:pb-28 sm:pt-44">
        <div className="site-container">
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="order-1">
              <FounderPhoto />
            </div>

            <div className="order-2">
              <p className="eyebrow">Founder &amp; developer</p>

              <h1 className="text-balance mt-5 text-[clamp(2.4rem,9vw,3.6rem)] font-light leading-[1] tracking-[-0.05em] text-ivory sm:text-[clamp(3.4rem,7vw,5.6rem)]">
                {FOUNDER_NAME}
              </h1>

              <p className="mt-4 text-sm font-medium uppercase tracking-[0.14em] text-gold-light">
                {FOUNDER_TITLE}
              </p>

              <div className="text-pretty mt-8 max-w-2xl space-y-5 text-base font-light leading-8 text-white/75">
                <p>
                  {FOUNDER_NAME} is a Nigerian software developer and
                  entrepreneur. He is the founder of Alfirdaus Technologies
                  Limited, a software company that builds school management
                  systems, Hifz tracking software, premium 3D websites and
                  AI-powered online stores.
                </p>
                <p>
                  Before writing software he spent years teaching Qur&apos;an
                  and working in school administration. That experience, along
                  with formal studies in computer applications, shaped the
                  practical, classroom-first approach behind every product he
                  builds.
                </p>
              </div>

              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {links.map((l) => {
                  const className =
                    "group block rounded-2xl border border-white/[0.08] bg-ink-soft p-5 transition-colors hover:border-gold/40";
                  const body = (
                    <>
                      <span className="flex items-center justify-between text-sm font-semibold text-ivory">
                        {l.label}
                        <span
                          className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        >
                          {l.external ? "↗" : "→"}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted">
                        {l.note}
                      </span>
                    </>
                  );

                  return (
                    <li key={l.href}>
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="me noopener noreferrer"
                          className={className}
                        >
                          {body}
                        </a>
                      ) : (
                        <Link href={l.href} className={className}>
                          {body}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
