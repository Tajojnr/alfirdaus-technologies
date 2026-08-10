import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowUpRightIcon,
  Bars2Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { AnimatePresence, motion } from 'framer-motion'

const navigation = [
  { name: 'Hifz', path: '/products' },
  { name: 'Websites', path: '/services' },
  { name: 'About', path: '/about' },
]
function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/30 shadow-[0_0_0_3px_rgba(184,138,68,0.05)]">
        <img
          src="/favicon.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="leading-none">
        <div className="text-sm font-semibold tracking-[0.01em] text-cream">
          Al-Firdaus
        </div>

        <div className="mt-1.5 text-[8px] uppercase tracking-[0.32em] text-cream/35">
          Technologies
        </div>
      </div>
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
        <div className="site-container">
          <div className="glass flex h-16 items-center justify-between rounded-full px-3 shadow-[0_14px_60px_rgba(0,0,0,0.25)] md:px-4">
            <Link
              to="/"
              className="shrink-0 rounded-full px-2 py-1"
              aria-label="Al-Firdaus Technologies home"
            >
              <Brand />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-cream text-ink'
                        : 'text-cream/55 hover:bg-white/5 hover:text-cream'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            <Link
              to="/contact"
              className="gold-gradient hidden items-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-ink transition-transform hover:scale-[1.02] lg:flex"
            >
              Talk to us
              <ArrowUpRightIcon className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink lg:hidden"
              aria-label="Open navigation"
              aria-expanded={open}
            >
              <Bars2Icon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#07100b] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="islamic-grid absolute inset-0 opacity-70" />

            <div className="absolute right-[-35%] top-[-10%] h-[30rem] w-[30rem] rounded-full bg-emerald/25 blur-[100px]" />

            <div className="site-container relative flex min-h-[100dvh] flex-col">
              <div className="flex h-20 items-center justify-between">
                <Link to="/">
                  <Brand />
                </Link>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream"
                  aria-label="Close navigation"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col justify-center py-10">
                <div className="mb-7 text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
                  Navigate
                </div>

                {navigation.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.055,
                      duration: 0.35,
                    }}
                  >
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-white/10 py-4 ${
                          isActive ? 'text-gold' : 'text-cream'
                        }`
                      }
                    >
                      <span className="display-serif text-[2.35rem] leading-none sm:text-5xl">
                        {item.name}
                      </span>

                      <span className="text-[10px] text-cream/25">
                        0{index + 1}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="pb-8">
                <Link
                  to="/contact"
                  className="gold-gradient flex w-full items-center justify-between rounded-full px-6 py-4 font-bold text-ink"
                >
                  Talk to us
                  <ArrowUpRightIcon className="h-5 w-5" />
                </Link>

                <div className="mt-6 flex justify-between text-[10px] uppercase tracking-[0.2em] text-cream/30">
                  <span>Abuja, Nigeria</span>
                  <span>Islamic EdTech</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar