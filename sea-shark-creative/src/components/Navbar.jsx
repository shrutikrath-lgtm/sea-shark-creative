import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { navLinks, brand, contact } from '../data/content'

export default function Navbar({ introComplete }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          introComplete ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0 pointer-events-none'
        } ${
          scrolled
            ? 'border-b border-sand/10 bg-abyss/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-abyss/80 to-transparent'
        }`}
      >
        <nav
          className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12"
          aria-label="Main navigation"
        >
          <a
            href="#top"
            data-cursor="TOP"
            className="group flex items-center gap-3 focus-visible:rounded-md"
          >
            <Logo tone="sand" className="w-24 sm:w-28 transition-transform duration-300 group-hover:scale-[1.03]" />
          </a>

          <ul className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="GO"
                  className="group relative flex items-baseline gap-1.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sand/75 transition-colors hover:text-sand"
                >
                  <span className="font-mono text-[10px] text-sand/40 transition-colors group-hover:text-sand">
                    {l.index}
                  </span>
                  <span>{l.label}</span>
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-sand transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              data-cursor="TALK"
              className="hidden items-center gap-2 rounded-full border border-sand/30 bg-sand/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-sand backdrop-blur-md transition-all hover:border-sand hover:bg-sand hover:text-abyss sm:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand/25 bg-abyss/60 text-sand backdrop-blur-md lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen Cinematic Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-abyss px-6 pb-10 pt-28 lg:hidden"
          >
            <ul className="space-y-3 border-t border-sand/15 pt-6">
              {navLinks.map((l, idx) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.04, duration: 0.35 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-sand/10 py-3 font-display text-3xl text-sand"
                  >
                    <span>{l.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-sand/45">{l.index}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-3 text-sm text-sand/70">
              <p className="font-semibold uppercase tracking-[0.2em] text-sand">{brand.tagline}</p>
              <p>{contact.location}</p>
              <a href={`mailto:${contact.email}`} className="block text-sand underline-offset-4 hover:underline">
                {contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
