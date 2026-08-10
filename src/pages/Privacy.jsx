import { Link } from 'react-router-dom'

function Privacy() {
  return (
    <main className="bg-ink pt-32">
      <section className="site-container pb-24 md:pb-32">
        <div className="max-w-3xl">
          <div className="eyebrow">
            Legal
          </div>

          <h1 className="page-title mt-7 text-cream">
            Privacy
            <span className="text-metal block italic">
              Policy.
            </span>
          </h1>

          <p className="mt-8 text-sm text-cream/35">
            Last updated: 9 August 2026
          </p>

          <div className="mt-14 space-y-12 text-sm leading-7 text-cream/55">

            <section>
              <h2 className="text-lg font-semibold text-cream">
                1. About this policy
              </h2>

              <p className="mt-4">
                This Privacy Policy explains how Al-Firdaus Technologies
                handles personal information when you visit our website or
                contact us through the communication channels provided on it.
              </p>

              <p className="mt-4">
                Al-Firdaus Technologies is based in Abuja, Nigeria.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                2. Information you provide
              </h2>

              <p className="mt-4">
                This website does not currently require user accounts and does
                not operate its own contact-form database.
              </p>

              <p className="mt-4">
                If you contact us through WhatsApp or email, you may provide
                information such as your name, school or institution, phone
                number, email address and details about the services you are
                interested in.
              </p>

              <p className="mt-4">
                Information sent through those channels is processed through
                the relevant communication provider and used by Al-Firdaus to
                respond to your enquiry and communicate with you about our
                services.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                3. How we use information
              </h2>

              <p className="mt-4">
                Information you provide may be used to respond to enquiries,
                discuss our Hifz management software or website services,
                arrange demonstrations or meetings, prepare proposals, and
                maintain necessary business correspondence.
              </p>

              <p className="mt-4">
                We do not sell personal information submitted to us through
                this website.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                4. Third-party services
              </h2>

              <p className="mt-4">
                Our website contains links to third-party services including
                WhatsApp, Instagram, YouTube, Facebook and TikTok. When you
                follow these links, those services may process information
                according to their own privacy policies and terms.
              </p>

              <p className="mt-4">
                Email communication is also processed through our email service
                provider. Al-Firdaus does not control the privacy practices of
                these third-party platforms.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                5. Website hosting and technical information
              </h2>

              <p className="mt-4">
                Our hosting provider may process limited technical information,
                such as IP addresses, browser information and server logs, as
                necessary to deliver, secure and maintain the website.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                6. Cookies and analytics
              </h2>

              <p className="mt-4">
                We do not currently use non-essential advertising or tracking
                cookies on this website. If we introduce analytics,
                advertising technologies or other non-essential tracking in
                the future, we will review this policy and any consent
                requirements before doing so.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                7. Retention and security
              </h2>

              <p className="mt-4">
                Business correspondence may be retained for as long as
                reasonably necessary to respond to enquiries, provide
                requested services, maintain appropriate business records or
                meet applicable legal obligations.
              </p>

              <p className="mt-4">
                We take reasonable steps to protect information under our
                control, but no method of electronic communication or storage
                can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                8. Student data and the Hifz system
              </h2>

              <p className="mt-4">
                This website is separate from the Al-Firdaus Hifz management
                system used by educational institutions. Student records are
                not collected through this marketing website.
              </p>

              <p className="mt-4">
                Where a school uses Al-Firdaus software to process student
                information, the handling of that information is subject to
                the arrangements and data-protection terms agreed with the
                institution.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                9. Your privacy rights
              </h2>

              <p className="mt-4">
                Depending on applicable law and the circumstances, you may have
                rights regarding personal information held about you, including
                rights to request access, correction or deletion.
              </p>

              <p className="mt-4">
                To make a privacy-related request, contact us using the email
                address below.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                10. Changes to this policy
              </h2>

              <p className="mt-4">
                We may update this policy as our website, services or legal
                obligations change. The latest version will be published on
                this page with its updated date.
              </p>
            </section>

            <section className="border-t border-white/[0.08] pt-8">
              <h2 className="text-lg font-semibold text-cream">
                Contact
              </h2>

              <p className="mt-4">
                Privacy questions can be sent to{' '}
                <a
                  href="mailto:alfirdaustechnologies@gmail.com"
                  className="text-gold-light hover:text-cream"
                >
                  alfirdaustechnologies@gmail.com
                </a>
                .
              </p>

              <p className="mt-4">
                Al-Firdaus Technologies
                <br />
                Abuja, Nigeria
              </p>
            </section>

          </div>

          <Link
            to="/"
            className="mt-14 inline-flex text-sm font-semibold text-gold-light"
          >
            Back to Al-Firdaus
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Privacy