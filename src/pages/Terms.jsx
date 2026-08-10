import { Link } from 'react-router-dom'

function Terms() {
  return (
    <main className="bg-ink pt-32">
      <section className="site-container pb-24 md:pb-32">
        <div className="max-w-3xl">
          <div className="eyebrow">
            Legal
          </div>

          <h1 className="page-title mt-7 text-cream">
            Terms of
            <span className="text-metal block italic">
              Use.
            </span>
          </h1>

          <p className="mt-8 text-sm text-cream/35">
            Last updated: 9 August 2026
          </p>

          <div className="mt-14 space-y-12 text-sm leading-7 text-cream/55">

            <section>
              <h2 className="text-lg font-semibold text-cream">
                1. About these terms
              </h2>

              <p className="mt-4">
                These Terms of Use apply to your use of the Al-Firdaus
                Technologies website.
              </p>

              <p className="mt-4">
                By using this website, you agree to use it lawfully and in
                accordance with these terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                2. Website information
              </h2>

              <p className="mt-4">
                Information on this website is provided to describe Al-Firdaus
                Technologies, our Hifz management software and our website
                services.
              </p>

              <p className="mt-4">
                Website content is general information and does not by itself
                constitute a contractual offer, service agreement, educational
                guarantee or professional advice.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                3. Service agreements
              </h2>

              <p className="mt-4">
                Specific software implementations, website projects, pricing,
                timelines, support arrangements and deliverables are governed
                by the proposal, agreement or other terms accepted between
                Al-Firdaus Technologies and the relevant institution.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                4. Hifz analysis and projections
              </h2>

              <p className="mt-4">
                The Al-Firdaus Hifz system may analyse recorded progress,
                surface patterns or areas that may require attention, and
                provide information or suggestions intended to support
                teachers and school leadership.
              </p>

              <p className="mt-4">
                These outputs support professional educational judgement. They
                should not be treated as infallible assessments or as a
                replacement for a qualified teacher's judgement.
              </p>

              <p className="mt-4">
                Where the system provides an estimated Hifz completion date,
                that date is a projection based on recorded information,
                remaining progress and the student's observed pace. The
                estimate may move earlier or later as the student's pace or
                circumstances change and is not a guarantee of completion by
                a particular date.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                5. Intellectual property
              </h2>

              <p className="mt-4">
                Unless otherwise stated, the Al-Firdaus name, website design,
                written content, software, product interfaces, graphics and
                other original materials made available by Al-Firdaus
                Technologies are owned by or licensed to Al-Firdaus
                Technologies and are protected by applicable intellectual
                property laws.
              </p>

              <p className="mt-4">
                You may not reproduce, redistribute, reverse engineer,
                republish or commercially exploit protected materials without
                appropriate permission, except where applicable law expressly
                permits it.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                6. Acceptable use
              </h2>

              <p className="mt-4">
                You must not misuse this website, attempt unauthorized access,
                interfere with its normal operation, introduce malicious code,
                use it for unlawful purposes or attempt to compromise its
                security.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                7. Third-party services
              </h2>

              <p className="mt-4">
                This website may link to third-party websites and services,
                including WhatsApp and social-media platforms. Those services
                are operated independently and are subject to their own terms
                and policies.
              </p>

              <p className="mt-4">
                A link from Al-Firdaus does not make us responsible for the
                availability, security, content or practices of a third-party
                service.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                8. Availability and changes
              </h2>

              <p className="mt-4">
                We may update, improve, suspend or change parts of this website
                or our publicly described services. We do not guarantee that
                this website will always be available without interruption or
                error.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                9. Liability
              </h2>

              <p className="mt-4">
                To the extent permitted by applicable law, Al-Firdaus
                Technologies is not responsible for indirect or consequential
                loss arising solely from reliance on general information
                published on this website or from the operation of third-party
                websites linked from it.
              </p>

              <p className="mt-4">
                Nothing in these terms excludes or limits liability where such
                exclusion or limitation is prohibited by applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cream">
                10. Changes to these terms
              </h2>

              <p className="mt-4">
                We may update these Terms of Use from time to time. The latest
                version will be published on this page with its updated date.
              </p>
            </section>

            <section className="border-t border-white/[0.08] pt-8">
              <h2 className="text-lg font-semibold text-cream">
                Contact
              </h2>

              <p className="mt-4">
                Questions about these terms can be sent to{' '}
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

export default Terms