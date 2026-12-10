import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for the Alfirdaus Technologies Limited corporate website.",
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. About this policy",
    content: [
      "This Privacy Policy explains how Alfirdaus Technologies Limited handles information when you visit alfirdaus.com.ng or contact us through links provided on the website.",
      "This policy applies to the Alfirdaus Technologies corporate website. Individual Alfirdaus products may require additional privacy notices where they collect or process information for their own functionality.",
    ],
  },
  {
    title: "2. Information you choose to provide",
    content: [
      "The corporate website currently directs enquiries to WhatsApp rather than collecting enquiry information through an on-site contact form.",
      "If you contact us through WhatsApp or another external communication platform, the information you send is provided voluntarily and is also subject to the privacy practices and terms of that platform.",
    ],
  },
  {
    title: "3. Technical information",
    content: [
      "Like most websites, our hosting and infrastructure providers may process limited technical information necessary to deliver, secure, and maintain the website. This can include information such as IP addresses, request information, device or browser details, and security logs.",
      "If we introduce analytics or similar measurement technologies, this policy will be updated to describe their use where appropriate.",
    ],
  },
  {
    title: "4. How information may be used",
    content: [
      "Information you voluntarily provide when communicating with Alfirdaus may be used to respond to enquiries, understand your requirements, discuss our products or services, provide support, and maintain appropriate business records.",
      "We do not claim to sell personal information.",
    ],
  },
  {
    title: "5. Third-party services and links",
    content: [
      "Our website contains links to third-party services and websites, including WhatsApp and social media platforms. It may also link to live projects hosted on other domains.",
      "When you leave alfirdaus.com.ng, the privacy practices of the destination service or website apply. Alfirdaus Technologies does not control the privacy policies of independent third parties.",
    ],
  },
  {
    title: "6. Data security",
    content: [
      "We take reasonable technical and organizational measures appropriate to the systems we operate. However, no method of transmission or storage can be guaranteed to be completely secure.",
      "Sensitive credentials such as private API keys and administrative secrets are not intended to be exposed through the public website.",
    ],
  },
  {
    title: "7. Data retention",
    content: [
      "Where you communicate directly with Alfirdaus Technologies, business correspondence may be retained for as long as reasonably necessary for the purpose of the communication, ongoing business relationships, record keeping, dispute resolution, or legal obligations.",
    ],
  },
  {
    title: "8. Your choices",
    content: [
      "You may choose not to provide information through our communication channels. If you have previously contacted us and have a question concerning information you provided, you can contact Alfirdaus Technologies using the contact information on this website.",
    ],
  },
  {
    title: "9. Children and student information",
    content: [
      "This corporate website is not designed to directly collect student educational records or personal information from children through public forms.",
      "Alfirdaus products that process information on behalf of educational institutions may be governed by additional agreements, controls, and privacy documentation appropriate to those products.",
    ],
  },
  {
    title: "10. Changes to this policy",
    content: [
      "We may update this Privacy Policy as the website, our products, legal requirements, or our data practices change. The current version will be published on this page with an updated effective date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-20">

        <div className="site-container relative py-24 md:py-32">
          <p className="eyebrow">Legal</p>

          <h1 className="mt-6 text-[clamp(3rem,6vw,5.5rem)] font-light tracking-[-0.055em] text-ivory">
            Privacy Policy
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
                Alfirdaus Technologies Limited respects the importance of
                privacy. This policy describes the practices applicable to our
                corporate website and general business enquiries.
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
              <h2 className="text-lg font-medium text-ivory">
                11. Contact
              </h2>

              <p className="mt-5 text-sm font-light leading-7 text-white/55">
                Questions about this policy can be directed to Alfirdaus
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