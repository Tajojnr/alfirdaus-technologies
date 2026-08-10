import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRightIcon,
  CheckIcon,
} from '@heroicons/react/24/outline'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

const institutionFeatures = [
  'School history',
  'Leadership',
  'Alumni',
  'Archives',
  'Admissions and enquiries',
  'News',
  'Galleries',
  'Events',
  'Downloads',
  'Staff pages',
  'Result portals where required',
  'WhatsApp and maps',
]

const infrastructure = [
  ['Domain', 'We handle the domain setup and configuration.'],
  ['Hosting', 'The website is deployed and hosted for reliable access.'],
  ['SSL', 'Secure HTTPS is configured as part of the launch.'],
  ['Performance', 'Content and assets are optimized without sacrificing visual quality.'],
]

function Services() {
  return (
    <main className="overflow-hidden bg-ink">

      {/* HERO */}
      <section className="relative min-h-[94svh] overflow-hidden pt-24">
        <div className="islamic-grid pointer-events-none absolute inset-0" />

        <div
          className="pointer-events-none absolute right-[-20rem] top-[-15rem] h-[56rem] w-[56rem] rounded-full bg-emerald/20 blur-[150px]"
          aria-hidden="true"
        />

        <div className="site-container relative grid min-h-[calc(94svh-6rem)] items-center gap-16 py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:py-20">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow">
              Premium School Websites
            </div>

            <h1 className="page-title mt-7 text-cream">
              Your school should not look
              <span className="text-metal block italic">
                like every other school.
              </span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-8 text-cream/50 md:text-lg">
              Custom websites built around your institution, its history,
              people, programmes and identity.
            </p>

            <Link
              to="/contact"
              className="gold-gradient mt-9 inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
            >
              Discuss Your Website
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Browser concept */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-emerald/10 blur-[90px]" />

            <div className="relative overflow-hidden rounded-[1.25rem] border border-white/[0.08] bg-[#07100d] shadow-[0_40px_120px_rgba(0,0,0,0.45)]">

              <div className="flex h-11 items-center gap-2 border-b border-white/[0.07] px-4">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/10" />
                <span className="h-2 w-2 rounded-full bg-white/10" />

                <div className="ml-3 h-5 flex-1 rounded-full bg-white/[0.035]" />
              </div>

              <div className="relative min-h-[400px] overflow-hidden p-6 sm:p-8">
                <div className="absolute right-[-5rem] top-[-5rem] h-56 w-56 rounded-full bg-emerald/20 blur-[70px]" />

                <div className="relative">
                  <div className="text-[8px] font-bold uppercase tracking-[0.22em] text-gold">
                    Your Institution
                  </div>

                  <div className="display-serif mt-5 max-w-sm text-4xl font-medium leading-[0.95] text-cream sm:text-5xl">
                    A website with its own identity.
                  </div>

                  <div className="mt-8 h-px bg-white/[0.07]" />

                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {[
                      'History',
                      'Admissions',
                      'Leadership',
                      'News',
                    ].map((item) => (
                      <div
                        key={item}
                        className="border-l border-gold/25 py-3 pl-4 text-xs text-cream/50"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 h-24 bg-gradient-to-r from-emerald/25 to-transparent" />
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* CORE POSITION */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24"
        >
          <div>
            <div className="eyebrow">
              Custom by default
            </div>

            <h2 className="section-title mt-6 text-cream">
              Not another school template.
            </h2>
          </div>

          <div className="flex items-end">
            <p className="editorial-copy">
              The website is designed around the school, not the other way
              around.
            </p>
          </div>
        </motion.div>
      </section>

      {/* THREE LAYERS */}
      <section className="py-28 md:py-40">
        <motion.div {...reveal} className="site-container">

          <div className="eyebrow">
            What we build around
          </div>

          <div className="mt-14 grid border-y border-white/[0.08] lg:grid-cols-3">

            {[
              [
                '01',
                'Identity',
                'A custom visual direction that belongs to your institution.',
              ],
              [
                '02',
                'Institution',
                'The history, people, programmes and information that make the school what it is.',
              ],
              [
                '03',
                'Infrastructure',
                'The domain, hosting, security and deployment needed to keep it online.',
              ],
            ].map(([number, title, text], index) => (
              <div
                key={number}
                className={`py-10 lg:px-9 ${
                  index < 2
                    ? 'border-b border-white/[0.08] lg:border-b-0 lg:border-r'
                    : ''
                }`}
              >
                <div className="text-[10px] font-bold tracking-[0.2em] text-gold">
                  {number}
                </div>

                <h3 className="display-serif mt-8 text-4xl font-medium text-cream">
                  {title}
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-7 text-cream/45">
                  {text}
                </p>
              </div>
            ))}

          </div>
        </motion.div>
      </section>

      {/* INSTITUTION */}
      <section className="bg-emerald py-28 md:py-36">
        <motion.div
          {...reveal}
          className="site-container grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24"
        >
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
              Your institution
            </div>

            <h2 className="display-serif mt-6 text-5xl font-medium leading-[0.95] tracking-[-0.035em] text-cream md:text-7xl">
              More than an admissions page.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-cream/60">
              A school has a history, a community and an archive. Its website
              should have room for all of them.
            </p>
          </div>

          <div className="grid sm:grid-cols-2">
            {institutionFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 border-b border-white/15 py-5 sm:odd:pr-6 sm:even:pl-6"
              >
                <CheckIcon className="h-4 w-4 shrink-0 text-gold-light" />

                <span className="text-sm text-cream/75">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CONTENT */}
      <section className="py-28 md:py-40">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <div className="eyebrow">
              Your content
            </div>

            <h2 className="section-title mt-6 text-cream">
              You know the school. We shape the presentation.
            </h2>
          </div>

          <div className="space-y-7 text-base leading-8 text-cream/50">
            <p>
              Your school supplies the information and photographs. We
              structure and optimize the material for the website.
            </p>

            <p>
              Photography is edited and prepared to create a consistent visual
              standard without unnecessarily sacrificing image quality.
            </p>
          </div>
        </motion.div>
      </section>

      {/* INFRASTRUCTURE */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        >
          <div>
            <div className="eyebrow">
              We handle the technical side
            </div>

            <h2 className="section-title mt-6 text-cream">
              From domain to launch.
            </h2>
          </div>

          <div className="border-t border-white/[0.08]">
            {infrastructure.map(([title, text], index) => (
              <div
                key={title}
                className="grid gap-3 border-b border-white/[0.08] py-7 sm:grid-cols-[3rem_0.6fr_1.4fr]"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-gold">
                  0{index + 1}
                </span>

                <span className="text-sm font-semibold text-cream">
                  {title}
                </span>

                <p className="text-sm leading-7 text-cream/45">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PRINCIPLE */}
      <section className="py-28 md:py-40">
        <motion.div
          {...reveal}
          className="site-container mx-auto max-w-5xl text-center"
        >
          <div className="eyebrow justify-center">
            Our standard
          </div>

          <p className="display-serif mt-8 text-5xl font-medium leading-[1] tracking-[-0.035em] text-cream md:text-7xl">
            Fast without feeling cheap.
            <span className="text-metal block italic">
              Beautiful without being heavy.
            </span>
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-32">
        <motion.div
          {...reveal}
          className="site-container cypress-surface rounded-[2rem] px-7 py-16 text-center md:px-16 md:py-24"
        >
          <div className="mx-auto max-w-3xl">

            <div className="eyebrow justify-center">
              Your school online
            </div>

            <h2 className="section-title mt-7 text-cream">
              Build something that belongs to your institution.
            </h2>

            <Link
              to="/contact"
              className="gold-gradient mt-9 inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
            >
              Discuss Your Website
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

          </div>
        </motion.div>
      </section>

    </main>
  )
}

export default Services