import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRightIcon,
  ChartBarSquareIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

function Home() {
  return (
    <main className="overflow-hidden bg-ink">
      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden pt-24">
        <div className="islamic-grid pointer-events-none absolute inset-0" />

        <div
          className="pointer-events-none absolute right-[-20rem] top-[-12rem] h-[52rem] w-[52rem] rounded-full bg-emerald/20 blur-[130px]"
          aria-hidden="true"
        />

        <div className="site-container relative grid min-h-[calc(100svh-6rem)] items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="eyebrow">
              Technology for Islamic education
            </div>

            <h1 className="mt-7 max-w-4xl">
              <span className="block text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[0.91] tracking-[-0.06em] text-cream">
                Technology built for
              </span>

              <span className="display-serif mt-2 block text-[clamp(3.6rem,8.4vw,8rem)] font-medium italic leading-[0.82] tracking-[-0.045em] text-gold-light">
                Islamic schools.
              </span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-7 text-cream/55 sm:text-lg sm:leading-8">
              Premium websites and Hifz management software, built by an
              educator who understands the classroom.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/hifz"
                className="gold-gradient inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
              >
                Explore Hifz
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                to="/websites"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-7 text-sm font-semibold text-cream transition hover:bg-white/[0.07]"
              >
                Build Your School Website
              </Link>
            </div>
          </motion.div>

          {/* Product preview */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="absolute -inset-12 rounded-full bg-emerald/15 blur-[80px]" />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#07100d] shadow-[0_40px_100px_rgba(0,0,0,0.45)]">
              <div className="flex h-12 items-center justify-between border-b border-white/[0.07] px-5">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gold" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cream/45">
                    Hifz Overview
                  </span>
                </div>

                <span className="text-[9px] text-cream/25">
                  Interface preview
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="grid grid-cols-4 gap-2">
                  {["Juz", "Hizb", "Page", "Rubu'"].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-2 py-4 text-center"
                    >
                      <span className="text-[10px] font-semibold text-cream/55">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-cream/35">
                      Programme progress
                    </span>

                    <span className="text-[9px] text-gold">
                      Progress view
                    </span>
                  </div>

                  <div className="mt-7 flex h-32 items-end gap-2">
                    {[42, 58, 47, 70, 61, 82, 74, 91, 78, 88, 95, 86].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-sm bg-gradient-to-t from-emerald to-emerald-bright"
                          style={{ height: `${height}%` }}
                        />
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TWO SERVICES */}
      <section className="border-y border-white/[0.07] bg-ink-soft py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="eyebrow">
            What we do
          </div>

          <h2 className="section-title mt-6 max-w-3xl text-cream">
            Choose what your school needs.
          </h2>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Link
              to="/hifz"
              className="group cypress-surface rounded-[2rem] p-8 transition duration-300 hover:-translate-y-1 md:p-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/20 text-gold">
                <ChartBarSquareIcon className="h-5 w-5" />
              </div>

              <div className="display-serif mt-16 text-4xl font-medium text-cream md:text-5xl">
                Hifz Management
              </div>

              <p className="mt-5 max-w-md leading-7 text-cream/45">
                Track memorization, spot areas that need attention and keep
                student progress visible.
              </p>

              <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-gold-light">
                Explore Hifz
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              to="/websites"
              className="group rounded-[2rem] border border-white/[0.08] bg-[#07100d] p-8 transition duration-300 hover:-translate-y-1 hover:border-gold/20 md:p-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/20 text-gold">
                <GlobeAltIcon className="h-5 w-5" />
              </div>

              <div className="display-serif mt-16 text-4xl font-medium text-cream md:text-5xl">
                Premium Websites
              </div>

              <p className="mt-5 max-w-md leading-7 text-cream/45">
                A digital presence designed around your school's identity,
                programmes and community.
              </p>

              <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-gold-light">
                Explore Websites
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </motion.div>
      </section>
      {/* HIFZ SYSTEM */}
      <section className="py-28 md:py-40">
        <motion.div {...reveal} className="site-container">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

            <div>
              <div className="eyebrow">
                Hifz Management
              </div>

              <h2 className="section-title mt-6 max-w-2xl text-cream">
                Your Hifz programme shouldn't live in notebooks.
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-cream/50">
                Keep Hifz and murajaah progress in one record across every
                student, class and stream.
              </p>

              <Link
                to="/hifz"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-light"
              >
                Explore Hifz
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="border-t border-white/[0.08]">
              {[
                [
                  '01',
                  'For teachers',
                  'Record Hifz and murajaah without relying on a paper ledger.',
                ],
                [
                  '02',
                  'For the programme',
                  'See students, classes and streams in one place.',
                ],
                [
                  '03',
                  'For leadership',
                  'See programme progress without asking each teacher for an update.',
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="grid gap-3 border-b border-white/[0.08] py-7 sm:grid-cols-[3rem_1fr] sm:gap-5"
                >
                  <span className="text-[10px] font-bold tracking-[0.2em] text-gold">
                    {number}
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold text-cream">
                      {title}
                    </h3>

                    <p className="mt-2 max-w-lg text-sm leading-7 text-cream/45">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </motion.div>
      </section>
      

      {/* ORIGIN */}
      <section className="bg-emerald py-28 md:py-36">
        <motion.div
          {...reveal}
          className="site-container grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24"
        >
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light">
              Our story
            </div>

            <h2 className="display-serif mt-6 text-5xl font-medium leading-[0.95] tracking-[-0.035em] text-cream md:text-7xl">
              Built in the classroom.
              <span className="block italic text-gold-light">
                Not the boardroom.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-cream/65">
              Al-Firdaus was founded by a Hafiz and Arabic teacher. The first
              Hifz tracker was built for his own class before it became a
              product.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-light"
            >
              Our story
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* TRUST */}
      <section className="py-24 md:py-32">
        <motion.div {...reveal} className="site-container">
          <div className="eyebrow">
            Selected clients
          </div>

          <div className="mt-10 grid border-y border-white/[0.08] sm:grid-cols-2">
            <div className="flex min-h-40 items-center border-b border-white/[0.08] py-10 sm:border-b-0 sm:border-r sm:px-8">
              <span className="display-serif text-3xl text-cream md:text-4xl">
                Elkanemi College
              </span>
            </div>

            <div className="flex min-h-40 items-center py-10 sm:px-8">
              <div>
                <span className="display-serif text-3xl text-cream md:text-4xl">
                  Misbahulilm Schools
                </span>

                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-cream/30">
                  Abuja
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-24 md:pb-32">
        <motion.div
          {...reveal}
          className="site-container cypress-surface rounded-[2rem] px-7 py-16 text-center md:px-16 md:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <div className="eyebrow justify-center">
              Have a school in mind?
            </div>

            <h2 className="section-title mt-7 text-cream">
              Tell us what your school needs.
            </h2>

            <p className="mx-auto mt-6 max-w-lg leading-7 text-cream/45">
              Hifz software or a better school website. Start with a
              conversation.
            </p>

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

export default Home