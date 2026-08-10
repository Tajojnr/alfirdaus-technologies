import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRightIcon,
  DevicePhoneMobileIcon,
  PaintBrushIcon,
  BoltIcon,
  GlobeAltIcon,
  CheckIcon,
} from '@heroicons/react/24/outline'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

const features = [
  {
    icon: PaintBrushIcon,
    title: 'Institution-Specific Design',
    text: 'A visual identity shaped around your school rather than a generic education template.',
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Responsive by Default',
    text: 'Designed to work cleanly across phones, tablets and desktop screens.',
  },
  {
    icon: BoltIcon,
    title: 'Modern Experience',
    text: 'Clear navigation, focused content and a polished experience for prospective families and your community.',
  },
  {
    icon: GlobeAltIcon,
    title: 'Built for Islamic Education',
    text: 'A team that understands the language, audience and identity of Islamic educational institutions.',
  },
]

const process = [
  ['01', 'Understand', 'We begin with your institution, audience, goals and current digital presence.'],
  ['02', 'Structure', 'We organise the information visitors need and establish a clear content hierarchy.'],
  ['03', 'Design & Build', 'The site is designed and developed around your institution rather than fitted into a generic template.'],
  ['04', 'Launch', 'After review and refinement, the website is prepared for its public launch.'],
]

function Services() {
  return (
    <main className="overflow-hidden bg-ink">
      <section className="relative flex min-h-[88vh] items-center pt-20">
        <div
          className="pointer-events-none absolute right-[-10%] top-[12%] h-[600px] w-[600px] rounded-full bg-emerald/25 blur-[150px]"
          aria-hidden="true"
        />

        <div className="site-container relative py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl"
          >
            <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              <span className="h-px w-10 bg-gold" />
              Premium Websites
            </div>

            <h1 className="display-serif display-serif max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-cream md:text-7xl lg:text-[84px]">
              Your school's digital presence
              <span className="block text-cream/45">
                should reflect its standards.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/60 md:text-xl">
              Modern, responsive websites designed specifically for Islamic
              educational institutions — built to communicate who you are with
              clarity and professionalism.
            </p>

            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-ink transition hover:bg-[#d3ad6a]"
            >
              Discuss Your School Website
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#08130f] py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              More than appearance
            </div>

            <h2 className="display-serif display-serif mt-5 text-4xl font-semibold leading-tight tracking-[-0.035em] text-cream md:text-5xl">
              Parents often meet your school online before they reach your gate.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-cream/60">
            <p>
              A school website isn't simply a place to put a phone number and
              a few photographs. It is often one of the first opportunities an
              institution has to communicate its values and standards.
            </p>

            <p>
              We build digital experiences that help Islamic schools present
              their identity, programmes and information professionally across
              modern devices.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              What matters
            </div>

            <h2 className="display-serif display-serif mt-5 text-4xl font-semibold tracking-[-0.035em] text-cream md:text-6xl">
              Designed with the institution in mind.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-white/10 bg-[#0a1713] p-8 transition hover:border-gold/25 md:p-10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="display-serif display-serif mt-8 text-2xl font-semibold text-cream">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-cream/55">
                    {feature.text}
                  </p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </section>

      <section className="bg-emerald py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Our process
            </div>

            <h2 className="display-serif display-serif mt-5 text-4xl font-semibold tracking-[-0.035em] text-cream md:text-6xl">
              Understand first. Design second.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/70">
              We don't begin by choosing a template. We begin by understanding
              the institution the website needs to represent.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/15 md:grid-cols-2">
            {process.map(([number, title, text]) => (
              <div key={number} className="bg-emerald p-8 md:p-10">
                <span className="text-xs font-semibold tracking-[0.2em] text-gold">
                  {number}
                </span>

                <h3 className="display-serif display-serif mt-6 text-2xl font-semibold text-cream">
                  {title}
                </h3>

                <p className="mt-4 leading-7 text-cream/65">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              The Al-Firdaus approach
            </div>

            <h2 className="display-serif display-serif mt-5 text-4xl font-semibold tracking-[-0.035em] text-cream md:text-5xl">
              Your Islamic identity isn't something we need explained from
              scratch.
            </h2>
          </div>

          <div>
            {[
              'Built specifically for Islamic educational institutions',
              'Designed around your school rather than a generic template',
              'Responsive across modern devices',
              'Local context and support from Nigeria',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-white/10 py-6"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                  <CheckIcon className="h-4 w-4 stroke-[3]" />
                </div>

                <span className="text-lg text-cream/80">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="pb-24 md:pb-32">
        <motion.div
          {...reveal}
          className="site-container rounded-3xl border border-gold/20 bg-[#0c1b16] px-7 py-14 text-center md:px-16 md:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Your institution, properly represented
            </div>

            <h2 className="display-serif display-serif mt-5 text-3xl font-semibold tracking-[-0.03em] text-cream md:text-5xl">
              Ready to improve how your school presents itself online?
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-cream/55">
              Tell us about your institution and what your current website is
              — or isn't — doing for you.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-ink transition hover:bg-[#d3ad6a]"
            >
              Discuss Your School Website
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default Services