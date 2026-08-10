import { motion } from 'framer-motion'
import {
  ArrowUpRightIcon,
  ChatBubbleLeftRightIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline'
import { contact, whatsappUrl } from '../config/contact'

const hifzMessage =
  "Assalamu alaikum. I'm interested in the Al-Firdaus Hifz Management System for our school."

const websiteMessage =
  "Assalamu alaikum. I'm interested in a premium website for our school."

const generalMessage =
  "Assalamu alaikum. I'd like to discuss how Al-Firdaus can help our school."

function Contact() {
  return (
    <main className="overflow-hidden bg-ink">
      <section className="relative min-h-[90svh] overflow-hidden pt-24">
        <div className="islamic-grid pointer-events-none absolute inset-0" />

        <div className="pointer-events-none absolute right-[-18rem] top-[-15rem] h-[52rem] w-[52rem] rounded-full bg-emerald/20 blur-[150px]" />

        <div className="site-container relative flex min-h-[calc(90svh-6rem)] items-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <div className="eyebrow">
              Talk to Al-Firdaus
            </div>

            <h1 className="page-title mt-7 max-w-5xl text-cream">
              Tell us what your
              <span className="text-metal block italic">
                school needs.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-cream/50">
              Start a WhatsApp conversation with us. Choose what you want to
              discuss and we will take it from there.
            </p>

            <div className="mt-14 grid gap-4 lg:grid-cols-2">
              <a
                href={whatsappUrl(hifzMessage)}
                target="_blank"
                rel="noreferrer"
                className="group cypress-surface p-7 transition duration-300 hover:-translate-y-1 sm:p-9"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                  Hifz Management
                </div>

                <div className="display-serif mt-8 text-4xl font-medium text-cream sm:text-5xl">
                  See the Hifz system.
                </div>

                <p className="mt-5 max-w-md text-sm leading-7 text-cream/45">
                  Discuss your Hifz programme and arrange a product
                  demonstration.
                </p>

                <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-gold-light">
                  Continue on WhatsApp
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>

              <a
                href={whatsappUrl(websiteMessage)}
                target="_blank"
                rel="noreferrer"
                className="group border border-white/[0.08] bg-[#07100d] p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/20 sm:p-9"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                  Premium Websites
                </div>

                <div className="display-serif mt-8 text-4xl font-medium text-cream sm:text-5xl">
                  Discuss your school website.
                </div>

                <p className="mt-5 max-w-md text-sm leading-7 text-cream/45">
                  Tell us about your school and what you want your digital
                  presence to achieve.
                </p>

                <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-gold-light">
                  Continue on WhatsApp
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            </div>

            <div className="mt-14 grid gap-8 border-t border-white/[0.08] pt-9 sm:grid-cols-2 lg:grid-cols-3">
              <a
                href={whatsappUrl(generalMessage)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <ChatBubbleLeftRightIcon className="mt-1 h-5 w-5 text-gold" />

                <div>
                  <div className="text-xs font-semibold text-cream">
                    WhatsApp
                  </div>

                  <div className="mt-2 text-sm text-cream/40">
                    {contact.whatsapp.display}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="group flex items-start gap-4"
              >
                <EnvelopeIcon className="mt-1 h-5 w-5 text-gold" />

                <div>
                  <div className="text-xs font-semibold text-cream">
                    Email
                  </div>

                  <div className="mt-2 break-all text-sm text-cream/40">
                    {contact.email}
                  </div>
                </div>
              </a>

              <div>
                <div className="text-xs font-semibold text-cream">
                  Location
                </div>

                <div className="mt-2 text-sm text-cream/40">
                  Abuja, Nigeria
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Contact