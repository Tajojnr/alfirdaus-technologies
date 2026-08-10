import { Link } from 'react-router-dom'
import { contact, whatsappUrl } from '../../config/contact'

const socialLinks = [
  {
    name: 'WhatsApp',
    href: whatsappUrl(
      "Assalamu alaikum. I'd like to discuss how Al-Firdaus can help our school."
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2.4 21.6l5-1.3A9.8 9.8 0 1 0 12 2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.7Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1-1.4-.7-2.4-1.3-3.3-2.9-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.7 1.1 2.9c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7 1-.2 1.4-1 1.6-1.9.2-.8.2-1.5.1-1.6-.2.1-.4 0-.6-.1Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: contact.social.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.4" cy="6.7" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: contact.social.youtube,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2s-.2-1.5-.8-2.2c-.8-.9-1.7-.9-2.1-1C15.8 3.8 12 3.8 12 3.8s-3.8 0-6.7.2c-.4.1-1.3.1-2.1 1-.6.7-.8 2.2-.8 2.2S2.2 9 2.2 10.8v1.7c0 1.8.2 3.6.2 3.6s.2 1.5.8 2.2c.8.9 1.8.9 2.3 1 1.7.2 6.5.2 6.5.2s3.8 0 6.7-.2c.4-.1 1.3-.1 2.1-1 .6-.7.8-2.2.8-2.2s.2-1.8.2-3.6v-1.7c0-1.8-.2-3.6-.2-3.6ZM9.9 14.7V8.5l5.8 3.1-5.8 3.1Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: contact.social.facebook,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.8 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5V13h2.8v8h3.5Z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: contact.social.tiktok,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M15.7 3c.3 1.7 1.3 2.9 3.3 3.1v3a7.7 7.7 0 0 1-3.3-.8v6.1a6.4 6.4 0 1 1-5.5-6.3v3.1a3.3 3.3 0 1 0 2.3 3.2V3h3.2Z" />
      </svg>
    ),
  },
]

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#030706]">
      <div className="islamic-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="pointer-events-none absolute bottom-[-18rem] left-1/2 h-[34rem] w-[50rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[130px]" />

      <div className="site-container relative">
        <div className="border-b border-white/[0.07] py-20 md:py-28">
          <div className="max-w-5xl">
            <div className="eyebrow">
              Al-Firdaus Technologies
            </div>

            <div className="display-serif mt-7 max-w-4xl text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.04em] text-cream">
              Built for schools that
              <span className="text-metal block italic">
                know who they are.
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-14 py-14 md:grid-cols-[1.25fr_0.7fr_0.8fr] md:gap-10 md:py-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/30 shadow-[0_0_0_3px_rgba(184,138,68,0.05)]">
                <img
                  src="/favicon.png"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <div className="text-sm font-semibold text-cream">
                  Al-Firdaus
                </div>

                <div className="mt-1 text-[8px] uppercase tracking-[0.3em] text-cream/30">
                  Technologies
                </div>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-cream/40">
              Premium websites and Hifz technology for Islamic educational
              institutions.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] text-cream/45 transition-all duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-gold/[0.07] hover:text-gold-light"
                >
                  <span className="h-4 w-4 transition-transform group-hover:scale-110">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">
              Explore
            </div>

            <nav className="flex flex-col items-start gap-1">
              {[
                ['Hifz', '/products'],
                ['Websites', '/services'],
                ['About', '/about'],
                ['Contact', '/contact'],
              ].map(([label, path]) => (
                <Link
                  key={path}
                  to={path}
                  className="py-2 text-sm text-cream/45 transition-colors hover:text-cream"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <div className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">
              Contact
            </div>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="block text-sm text-cream/55 transition hover:text-cream"
            >
              {contact.whatsapp.display}
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="mt-3 block break-all text-sm text-cream/55 transition hover:text-cream"
            >
              {contact.email}
            </a>

            <div className="display-serif mt-7 text-2xl text-cream">
              Abuja, Nigeria.
            </div>
          </div>
        </div>

                  <div className="flex items-center gap-5">
            <Link
              to="/privacy"
              className="transition-colors hover:text-cream/60"
            >
              Privacy
            </Link>

            <Link
              to="/terms"
              className="transition-colors hover:text-cream/60"
            >
              Terms
            </Link>
          </div>
        <div className="brass-rule" />

        <div className="flex flex-col gap-3 py-7 text-[10px] uppercase tracking-[0.16em] text-cream/25 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Ãƒâ€šÃ‚Â© {new Date().getFullYear()} Al-Firdaus Technologies
          </span>

          <span>
            Built in the classroom Ãƒâ€šÃ‚Â· Abuja
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer