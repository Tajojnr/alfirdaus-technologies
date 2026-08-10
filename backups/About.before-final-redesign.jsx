import { motion } from 'framer-motion'
import { CheckIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

const differences = [
  'Built by an educator, not adapted by outsiders',
  'Native Arabic support, not a translated afterthought',
  "Hifz tracking — Juz, Hizb, page, Rubu' — at the core of the system, not bolted on",
  'Local support, built and based in Nigeria',
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

function About() {
  return (
    <main className="overflow-hidden bg-ink">
      {/* Hero */}
      <section className="relative flex min-h-[78vh] items-center pt-20">
        <div
          className="pointer-events-none absolute right-[-10%] top-[10%] h-[500px] w-[500px] rounded-full bg-emerald/20 blur-[140px]"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute left-[-5%] top-[35%] h-[300px] w-[300px] rounded-full bg-gold/5 blur-[100px]"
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
              Our story
            </div>

            <h1 className="display-serif display-serif max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-cream md:text-7xl lg:text-[86px]">
              Built in the Classroom.
              <span className="block text-cream/45">Not the Boardroom.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/55 md:text-xl md:leading-9">
              Al-Firdaus Technologies was founded by a Hafiz and Arabic teacher
              who got tired of watching good schools run on paper — and built
              something better.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="border-y border-white/10 bg-[#08130f] py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                01 — Our Story
              </div>
              <h2 className="display-serif display-serif mt-5 text-3xl font-semibold tracking-tight text-cream md:text-4xl">
                It started with a classroom problem.
              </h2>
            </div>

            <div className="space-y-7 text-lg leading-8 text-cream/65">
              <p>
                Before Al-Firdaus Technologies existed, our founder stood in
                front of a classroom — not behind a screen.
              </p>

              <p>
                As a certified Hafiz and Arabic teacher, he taught across several
                schools in Maiduguri, Abuja, and Keffi, watching the same
                problems repeat everywhere he went: memorization progress
                trapped in a single teacher's memory, report cards compiled by
                hand, fee collection turning into a monthly scramble.
              </p>

              <p>
                In January 2026, while teaching Qur'an and Islamic Studies at a
                school in Abuja, he built a small hifz-tracking tool — not for a
                company, just for his own class. What started as twenty
                discarded prototypes over six months became the foundation of
                Al-Firdaus Technologies.
              </p>

              <p className="border-l-2 border-gold pl-6 text-cream">
                The name isn't a coincidence. It's the same one his father gave
                the school where he taught his very first class.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Difference */}
      <section className="bg-emerald py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                02 — Why it's different
              </div>

              <h2 className="display-serif display-serif mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-cream md:text-5xl">
                Islamic education isn't an add-on.
              </h2>

              <p className="mt-7 max-w-xl text-lg leading-8 text-cream/70">
                Most school management software was built for conventional
                schools, then adapted for Islamic ones. We started the other
                way around. Hifz tracking, Arabic language skills, and Islamic
                values aren't features we added — they're the reason this
                company exists.
              </p>
            </div>

            <div className="space-y-4">
              {differences.map((item) => (
                <div
                  key={item}
                  className="flex gap-4 border-b border-white/15 py-5"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                    <CheckIcon className="h-4 w-4 stroke-[3]" />
                  </div>
                  <p className="leading-7 text-cream">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="relative py-28 md:py-40">
        <motion.div
          {...reveal}
          className="site-container mx-auto max-w-5xl text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Mission
          </div>

          <p className="mt-9 text-3xl font-medium leading-[1.35] tracking-[-0.025em] text-cream md:text-5xl md:leading-[1.25]">
            Our mission is simple to state and demanding to live up to: give
            every Islamic school — from a single-classroom Qur'an school to a
            full-scale academy — the same quality of digital tools available to
            the world's best-resourced private schools, without asking a single
            school to compromise on its Islamic identity.
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-32">
        <motion.div
          {...reveal}
          className="site-container overflow-hidden rounded-3xl border border-gold/20 bg-[#0c1b16] px-7 py-16 text-center md:px-16 md:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <h2 className="display-serif display-serif text-3xl font-semibold tracking-tight text-cream md:text-5xl">
              See what a system built specifically for your school could look
              like.
            </h2>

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

export default About
