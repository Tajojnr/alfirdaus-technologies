import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRightIcon,
  BuildingOffice2Icon,
} from '@heroicons/react/24/outline'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

const projects = [
  {
    number: '01',
    name: 'Elkanemi College',
    location: 'Nigeria',
  },
  {
    number: '02',
    name: 'Misbahulilm Schools',
    location: 'Abuja, Nigeria',
  },
]

function Portfolio() {
  return (
    <main className="overflow-hidden bg-ink">
      {/* Hero */}
      <section className="relative flex min-h-[72vh] items-center pt-20">
        <div
          className="pointer-events-none absolute right-[-10%] top-[10%] h-[550px] w-[550px] rounded-full bg-emerald/20 blur-[150px]"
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
              Selected Work
            </div>

            <h1 className="display-serif display-serif max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-cream md:text-7xl lg:text-[84px]">
              Built for institutions
              <span className="block text-cream/45">doing real work.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/60 md:text-xl">
              Al-Firdaus works with educational institutions to build digital
              tools shaped around their identity and needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-t border-white/10 bg-[#08130f] py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="mb-14 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Our clients
            </div>

            <h2 className="display-serif display-serif mt-5 text-4xl font-semibold tracking-[-0.035em] text-cream md:text-5xl">
              Institutions we've worked with.
            </h2>
          </div>

          <div className="space-y-5">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group grid gap-8 rounded-3xl border border-white/10 bg-ink p-7 transition hover:border-gold/30 md:grid-cols-[0.7fr_1.3fr] md:p-10"
              >
                <div className="flex min-h-64 items-center justify-center rounded-2xl border border-white/10 bg-[#101712]">
                  <div className="text-center">
                    <BuildingOffice2Icon className="mx-auto h-10 w-10 text-gold/60" />
                    <div className="mt-4 text-xs uppercase tracking-[0.2em] text-cream/30">
                      Project imagery
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.2em] text-gold">
                        {project.number}
                      </span>

                      <span className="text-sm text-cream/40">
                        {project.location}
                      </span>
                    </div>

                    <h3 className="display-serif display-serif mt-8 text-3xl font-semibold tracking-tight text-cream md:text-4xl">
                      {project.name}
                    </h3>

                    <p className="mt-5 max-w-xl leading-7 text-cream/50">
                      Project details and verified outcomes will be added as
                      the case study is documented.
                    </p>
                  </div>

                  <div className="mt-10 flex items-center gap-2 text-sm font-semibold text-cream/40">
                    Case study coming soon
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Approach */}
      <section className="bg-emerald py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Our approach
            </div>

            <h2 className="display-serif display-serif mt-5 text-4xl font-semibold leading-tight tracking-[-0.035em] text-cream md:text-5xl">
              We'd rather understand the institution before proposing the
              technology.
            </h2>
          </div>

          <div className="text-lg leading-8 text-cream/70">
            <p>
              Every school has its own structure, priorities and challenges.
              Our work begins by understanding those realities rather than
              assuming one solution fits every institution.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-gold"
            >
              Why Al-Firdaus works this way
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container rounded-3xl border border-gold/20 bg-[#0c1b16] px-7 py-14 text-center md:px-16 md:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Your institution could be next
            </div>

            <h2 className="display-serif display-serif mt-5 text-3xl font-semibold tracking-[-0.03em] text-cream md:text-5xl">
              Start by showing us how your school currently works.
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-cream/55">
              We'll understand the problem before recommending what should be
              built.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-ink transition hover:bg-[#d3ad6a]"
            >
              Request an Institutional Workflow Audit
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default Portfolio