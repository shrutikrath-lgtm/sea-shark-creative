import { ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { brand, contact, navLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative z-[2] overflow-hidden border-t border-sand/15 bg-abyss/85 pb-10 pt-20 text-sand sm:pt-24">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 pb-16 md:grid-cols-[1.1fr_0.9fr_auto] md:items-start">
          <div>
            <div className="inline-block rounded-2xl bg-sand px-5 py-4">
              <Logo tone="ocean" className="w-40 sm:w-44" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand/70">
              {brand.description}
            </p>
          </div>

          <div className="space-y-2.5 text-sm text-sand/80">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sand/50">
              Studio Coordinates
            </p>
            <p className="font-display text-xl text-sand">{brand.tagline}</p>
            <p className="pt-1">
              <a href={`mailto:${contact.email}`} className="hover:text-sand hover:underline">
                {contact.email}
              </a>
            </p>
            <p>
              <a href={`tel:+${contact.countryCode}${contact.phone}`} className="hover:text-sand hover:underline">
                {contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand hover:underline"
              >
                {contact.instagramHandle}
              </a>
            </p>
            <p className="text-sand/60">{contact.location}</p>
          </div>

          <div className="flex flex-col justify-between gap-8">
            <nav aria-label="Footer navigation">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sand/50">
                Navigation
              </p>
              <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sand/75 transition-colors hover:text-sand hover:underline"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#top"
              data-cursor="SURFACE"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-sand/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand transition-colors hover:border-sand hover:bg-sand hover:text-abyss"
            >
              <span>Back to Surface</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Giant Cinematic Watermark */}
        <div
          className="select-none border-y border-sand/10 py-6 text-center font-display text-[clamp(2.4rem,9.5vw,9.5rem)] font-semibold leading-none tracking-[-0.04em] text-sand/[0.06]"
          aria-hidden="true"
        >
          {brand.name}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-sand/55">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.22em]">{brand.manifesto}</p>
        </div>
      </div>
    </footer>
  )
}
