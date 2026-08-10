import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRightIcon,
  BookOpenIcon,
  DocumentArrowDownIcon,
} from '@heroicons/react/24/outline'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

const engineSteps = [
  {
    number: '01',
    title: 'Record',
    text: 'Hifz and murajaah are recorded against the actual structure of the Quran.',
  },
  {
    number: '02',
    title: 'Understand',
    text: 'The engine analyses pace, recurring patterns, strengths and areas that may need attention.',
  },
  {
    number: '03',
    title: 'Project',
    text: 'The system estimates completion from the student current pace and updates the projection as that pace changes.',
  },
  {
    number: '04',
    title: 'Report',
    text: 'Useful reports turn the record into clear information for parents and school leadership.',
  },
]

function Products() {
  return (
    <main className="overflow-hidden bg-ink">

      {/* HERO */}
      <section className="relative min-h-[94svh] overflow-hidden pt-24">
        <div className="islamic-grid pointer-events-none absolute inset-0" />

        <div
          className="pointer-events-none absolute right-[-20rem] top-[-15rem] h-[56rem] w-[56rem] rounded-full bg-emerald/20 blur-[150px]"
          aria-hidden="true"
        />

        <div className="site-container relative grid min-h-[calc(94svh-6rem)] items-center gap-14 py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:py-20">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow">
              Al-Firdaus Hifz
            </div>

            <h1 className="page-title mt-7 text-cream">
              Know how every Hifz student
              <span className="text-metal block italic">
                is progressing.
              </span>
            </h1>

            <p className="mt-9 max-w-2xl text-base leading-8 text-cream/50 md:text-lg">
              Record Hifz and murajaah, understand patterns, project progress
              and give teachers, parents and leadership the information they
              need.
            </p>

            <Link
              to="/contact"
              className="gold-gradient mt-9 inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
            >
              Book a Hifz Demo
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Quran engine visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-emerald/10 blur-[80px]" />

            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#07100d] p-5 shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:p-7">

              <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                    Quran Engine
                  </div>

                  <div className="mt-2 text-sm font-semibold text-cream">
                    Structured Quran Map
                  </div>
                </div>

                <BookOpenIcon className="h-5 w-5 text-gold/70" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3">
                {[
                  ['Surah', 'Mapped'],
                  ['Ayah', 'Mapped'],
                  ['Page', 'Mapped'],
                  ["Juz'", 'Mapped'],
                  ['Hizb', 'Mapped'],
                  ["Rubu'", 'Mapped'],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="bg-[#08120e] p-4 sm:p-5"
                  >
                    <div className="text-[9px] uppercase tracking-[0.17em] text-cream/30">
                      {label}
                    </div>

                    <div className="mt-3 text-sm font-semibold text-cream/75">
                      {value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-4 border-t border-white/[0.07] pt-5">
                <div className="h-2 w-2 rounded-full bg-emerald-bright" />

                <p className="text-xs leading-6 text-cream/40">
                  Hifz records connect to the structure of the Quran itself.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* CORE IDEA */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24"
        >
          <div>
            <div className="eyebrow">
              Institutional memory
            </div>

            <h2 className="section-title mt-6 text-cream">
              The record should belong to the school.
            </h2>
          </div>

          <div className="flex items-end">
            <p className="editorial-copy">
              If a notebook is lost or a teacher leaves, a student's Hifz
              history should not disappear with them.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ENGINE */}
      <section className="py-28 md:py-40">
        <motion.div {...reveal} className="site-container">

          <div className="max-w-3xl">
            <div className="eyebrow">
              The engine
            </div>

            <h2 className="section-title mt-6 text-cream">
              Record. Understand. Project. Report.
            </h2>
          </div>

          <div className="mt-16 border-t border-white/[0.08]">
            {engineSteps.map((step) => (
              <div
                key={step.number}
                className="grid gap-4 border-b border-white/[0.08] py-8 md:grid-cols-[5rem_0.7fr_1.3fr] md:items-start md:gap-8"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-gold">
                  {step.number}
                </span>

                <h3 className="text-lg font-semibold text-cream">
                  {step.title}
                </h3>

                <p className="max-w-xl text-sm leading-7 text-cream/45">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

        </motion.div>
      </section>

      {/* ANALYSIS */}
      <section className="bg-emerald py-28 md:py-36">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
              Beyond record keeping
            </div>

            <h2 className="display-serif mt-6 text-5xl font-medium leading-[0.95] tracking-[-0.035em] text-cream md:text-7xl">
              Find the patterns a notebook cannot.
            </h2>
          </div>

          <div className="border-t border-white/15">
            {[
              [
                'Pace',
                'See how a student is progressing over time.',
              ],
              [
                'Patterns',
                'Surface recurring patterns in the student record.',
              ],
              [
                'Areas needing attention',
                'Bring possible weak areas to the teacher attention.',
              ],
              [
                'Suggestions',
                'Give the teacher useful information to support the next decision.',
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className="border-b border-white/15 py-6"
              >
                <div className="text-sm font-semibold text-cream">
                  {title}
                </div>

                <p className="mt-2 text-sm leading-7 text-cream/60">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJECTION */}
      <section className="py-28 md:py-40">
        <motion.div
          {...reveal}
          className="site-container grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24"
        >
          <div>
            <div className="eyebrow">
              Projection
            </div>

            <h2 className="section-title mt-6 text-cream">
              Where could this pace lead?
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-cream/50">
              The system uses the student's current memorization pace and the
              remaining portion of the Quran to estimate an approximate
              completion date.
            </p>

            <p className="mt-4 max-w-xl text-xs leading-6 text-cream/30">
              The estimate changes when the student's pace changes. It is a
              projection, not a promised completion date.
            </p>
          </div>

          <div className="cypress-surface p-7 sm:p-9">
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
              Estimated completion
            </div>

            <div className="display-serif mt-7 text-5xl font-medium text-cream sm:text-6xl">
              Dynamic
            </div>

            <div className="mt-8 brass-rule" />

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="text-[9px] uppercase tracking-[0.16em] text-cream/30">
                  Based on
                </div>

                <div className="mt-2 text-sm text-cream/70">
                  Current pace
                </div>
              </div>

              <div>
                <div className="text-[9px] uppercase tracking-[0.16em] text-cream/30">
                  Recalculated when
                </div>

                <div className="mt-2 text-sm text-cream/70">
                  Pace changes
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* REPORTING */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-28 md:py-36">
        <motion.div {...reveal} className="site-container">

          <div className="max-w-3xl">
            <div className="eyebrow">
              Reporting
            </div>

            <h2 className="section-title mt-6 text-cream">
              The right information for the right person.
            </h2>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden border-y border-white/[0.08] bg-white/[0.08] md:grid-cols-2">

            <div className="bg-ink-soft py-10 md:pr-12">
              <div className="flex items-center gap-3">
                <DocumentArrowDownIcon className="h-5 w-5 text-gold" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  Parents
                </span>
              </div>

              <h3 className="display-serif mt-8 text-4xl font-medium text-cream">
                Understand your child's progress.
              </h3>

              <ul className="mt-8 space-y-4 text-sm text-cream/50">
                <li>Progress</li>
                <li>Strengths</li>
                <li>Areas needing attention</li>
                <li>Holiday suggestions</li>
              </ul>
            </div>

            <div className="bg-ink-soft py-10 md:pl-12">
              <div className="flex items-center gap-3">
                <DocumentArrowDownIcon className="h-5 w-5 text-gold" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  School leadership
                </span>
              </div>

              <h3 className="display-serif mt-8 text-4xl font-medium text-cream">
                See where the programme needs attention.
              </h3>

              <ul className="mt-8 space-y-4 text-sm text-cream/50">
                <li>Students below expected pace</li>
                <li>Declining progress</li>
                <li>Stagnant progress</li>
                <li>Programme-level visibility</li>
              </ul>
            </div>

          </div>
        </motion.div>
      </section>

      {/* EASE OF USE */}
      <section className="py-28 md:py-40">
        <motion.div
          {...reveal}
          className="site-container mx-auto max-w-5xl text-center"
        >
          <div className="eyebrow justify-center">
            Built for teachers
          </div>

          <p className="display-serif mt-8 text-5xl font-medium leading-[1] tracking-[-0.035em] text-cream md:text-7xl">
            Less work for the teacher.
            <span className="text-metal block italic">
              Not more.
            </span>
          </p>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-cream/45">
            The technology should solve the record-keeping problem without
            creating a new data-entry problem.
          </p>
        </motion.div>
      </section>

      {/* ADOPTION */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container grid gap-14 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <div className="eyebrow">
              Easy to adopt
            </div>

            <h2 className="section-title mt-6 text-cream">
              Keep the school systems you already use.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-cream/50">
            <p>
              Al-Firdaus adds a dedicated Hifz layer alongside your existing
              school management system.
            </p>

            <p>
              Existing student data can be imported. Teachers and
              administrators receive training and a user manual.
            </p>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <motion.div
          {...reveal}
          className="site-container cypress-surface rounded-[2rem] px-7 py-16 text-center md:px-16 md:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <div className="eyebrow justify-center">
              See the system
            </div>

            <h2 className="section-title mt-7 text-cream">
              See it with your school's Hifz structure.
            </h2>

            <Link
              to="/contact"
              className="gold-gradient mt-9 inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
            >
              Book a Hifz Demo
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

    </main>
  )
}

export default Products