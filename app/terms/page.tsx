import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the Alfirdaus Technologies Limited corporate website.",
  alternates: {
    canonical: "/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Website purpose",
    content: [
      "alfirdaus.com.ng is the corporate website of Alfirdaus Technologies Limited. It provides information about the company, its products, services, projects, and ways to contact us.",
      "These terms govern use of the public corporate website. Individual software products or services may be governed by additional agreements or terms.",
    ],
  },
  {
    title: "2. Informational content",
    content: [
      "We aim to keep information on this website accurate and current. Products under development or upgrade are identified where appropriate, but features, availability, interfaces, and service details may change over time.",
      "Information published on this website does not by itself create a contractual commitment to deliver a specific product, feature, price, or timeline.",
    ],
  },
  {
    title: "3. Product demonstrations",
    content: [
      "Some screenshots and demonstrations are used to show existing or previous product functionality. Where a demonstration uses fictional information or represents an earlier software version, we aim to identify that context.",
      "Interfaces may evolve as products are developed and improved.",
    ],
  },
  {
    title: "4. Third-party links",
    content: [
      "The website may link to third-party platforms, social networks, WhatsApp, live websites, or other external services. External websites are governed by their own terms and policies.",
      "A link does not necessarily imply endorsement of all content, products, or practices of an independent third party.",
    ],
  },
  {
    title: "5. Intellectual property",
    content: [
      "Unless otherwise stated, the Alfirdaus name, website design, original written content, product interfaces, software branding, graphics, and other original materials on this corporate website belong to Alfirdaus Technologies Limited or are used with appropriate permission.",
      "You may view and share links to public pages for normal informational purposes. You may not reproduce substantial website content, impersonate Alfirdaus Technologies, or present our work as your own without authorization.",
    ],
  },
  {
    title: "6. Acceptable use",
    content: [
      "You must not attempt to interfere with the website's normal operation, gain unauthorized access to systems, distribute malicious code, abuse communication channels, or use the website for unlawful activity.",
    ],
  },
  {
    title: "7. Availability",
    content: [
      "We may modify, suspend, replace, or discontinue parts of the website as the company, its products, and its services evolve.",
      "Although we aim to maintain reliable access, we do not guarantee that the public website will always be available without interruption.",
    ],
  },
  {
    title: "8. No examination-board affiliation",
    content: [
      "Alfirdaus JAMB Forge is an independent educational preparation product. References to JAMB describe the examination context for which students prepare and do not indicate that the product is operated, sponsored, or endorsed by the Joint Admissions and Matriculation Board.",
    ],
  },
  {
    title: "9. Limitation of website information",
    content: [
      "Use of information on this public website is at your discretion. Formal commercial arrangements, implementation responsibilities, product access, pricing, support obligations, and other material terms should be confirmed separately in the relevant agreement or communication.",
    ],
  },
  {
    title: "10. Changes to these terms",
    content: [
      "We may update these Terms of Use as the website and company evolve. The current version will be made available on this page with an updated effective date.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-20">

        <div className="site-container relative py-24 md:py-32">
          <p className="eyebrow">Legal</p>

          <h1 className="mt-6 text-[clamp(3rem,6vw,5.5rem)] font-light tracking-[-0.055em] text-ivory">
            Terms of Use
          </h1>

          <p className="mt-6 text-sm font-light text-white/55">
            Effective: 7 September 2026
          </p>
        </div>
      </section>

      <section className="bg-ink">
        <div className="site-container py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="border-l border-gold/40 pl-6">
              <p className="text-base font-light leading-8 text-white/50">
                By accessing the Alfirdaus Technologies corporate website, you
                agree to use it in accordance with these terms and applicable
                law.
              </p>
            </div>

            <div className="mt-14">
              {sections.map((section) => (
                <article
                  key={section.title}
                  className="border-t border-white/[0.07] py-9"
                >
                  <h2 className="text-lg font-medium tracking-[-0.025em] text-ivory">
                    {section.title}
                  </h2>

                  <div className="mt-5 space-y-4">
                    {section.content.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm font-light leading-7 text-white/55"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="border-t border-white/[0.07] pt-9">
              <h2 className="text-lg font-medium text-ivory">11. Contact</h2>

              <p className="mt-5 text-sm font-light leading-7 text-white/55">
                Questions relating to these terms can be directed to Alfirdaus
                Technologies through our contact page.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-gold"
              >
                Contact Alfirdaus
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}