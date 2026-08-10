import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

const differences = [
  'Built by an educator, not adapted by outsiders',
  'Arabic and Hifz workflows understood from the beginning',
  'Hifz structure at the core of the system, not bolted on',
  'Built and supported in Nigeria',
]

function About() {
  return (
    <main className="overflow-hidden bg-ink">

      {/* HERO */}
      <section className="relative min-h-[92svh] overflow-hidden pt-24">
        <div className="islamic-grid pointer-events-none absolute inset-0" />

        <div
          className="pointer-events-none absolute right-[-18rem] top-[-14rem] h-[54rem] w-[54rem] rounded-full bg-emerald/20 blur-[150px]"
          aria-hidden="true"
        />

        <div className="site-container relative flex min-h-[calc(92svh-6rem)] items-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85 }}
            className="max-w-5xl"
          >
            <div className="eyebrow">
              Our story
            </div>

            <h1 className="page-title mt-7 text-cream">
              Built in the classroom.
              <span className="text-metal block italic">
                Not the boardroom.
              </span>
            </h1>

            <p className="mt-9 max-w-2xl text-base leading-8 text-cream/50 md:text-lg">
              Al-Firdaus Technologies was founded by a Hafiz and Arabic teacher
              who got tired of watching good schools run on paper.
            </p>
          </motion.div>
        </div>
      </section>

      {/* STORY */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-24 md:py-36">
        <motion.div {...reveal} className="site-container">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

            <div>
              <div className="eyebrow">
                The beginning
              </div>

              <h2 className="section-title mt-6 text-cream">
                It started in front of a class.
              </h2>
            </div>

            <div className="space-y-8 text-base leading-8 text-cream/60 md:text-lg md:leading-9">
              <p>
                Before Al-Firdaus Technologies existed, our founder stood in
                front of a classroom, not behind a screen.
              </p>

              <p>
                As a certified Hafiz and Arabic teacher, he taught across
                schools in Maiduguri, Abuja and Keffi, and saw the same
                problems repeat everywhere: memorization progress trapped in
                one teacher's memory, report cards compiled by hand, records
                that could not survive a lost notebook.
              </p>

              <p>
                In January 2026, while teaching Qur'an and Islamic Studies at a
                school in Abuja, he built a small Hifz tracking tool. Not for a
                company. For his own class.
              </p>

              <p className="border-l border-gold/60 pl-7 text-cream">
                The name is not a coincidence. It is the same one his father
                gave the school where he taught his very first class.
              </p>
            </div>

          </div>
        </motion.div>
      </section>

      {/* DIFFERENCE */}
      <section className="bg-emerald py-28 md:py-36">
        <motion.div
          {...reveal}
          className="site-container grid gap-16 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
              Why it is different
            </div>

            <h2 className="display-serif mt-6 text-5xl font-medium leading-[0.95] tracking-[-0.035em] text-cream md:text-7xl">
              Islamic education is not an add-on.
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-cream/70">
              Most school software was built for conventional schools and then
              adapted for Islamic ones. We started the other way around.
            </p>
          </div>

          <div className="border-t border-white/15">
            {differences.map((item) => (
              <div
                key={item}
                className="border-b border-white/15 py-6"
              >
                <span className="text-base text-cream/85">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* MISSION */}
      <section className="py-28 md:py-44">
        <motion.div
          {...reveal}
          className="site-container mx-auto max-w-5xl text-center"
        >
          <div className="eyebrow justify-center">
            Our mission
          </div>

          <p className="display-serif mt-10 text-4xl font-medium leading-[1.12] tracking-[-0.03em] text-cream md:text-6xl md:leading-[1.08]">
            Give every Islamic school, from a single-classroom Qur'an school to
            a full academy, the quality of digital tools available to the
            best-resourced schools, without asking any of them to compromise
            their Islamic identity.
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
              Work with us
            </div>

            <h2 className="section-title mt-7 text-cream">
              Tell us what your school needs.
            </h2>

            <Link
              to="/contact"
              className="gold-gradient mt-9 inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
            >
              Talk to us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

          </div>
        </motion.div>
      </section>

    </main>
  )
}

export default About