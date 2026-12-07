import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Share2,
  PenTool,
  Sparkles,
  Clapperboard,
  Camera,
  Compass,
  Megaphone,
  Monitor,
  ArrowUpRight,
} from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import MagneticButton from './ui/MagneticButton'
import { services } from '../data/content'

const icons = {
  Share2,
  PenTool,
  Sparkles,
  Clapperboard,
  Camera,
  Compass,
  Megaphone,
  Monitor,
}

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = services[activeIndex]
  const ActiveIcon = icons[active.icon]

  // Preload all service preview images on mount to prevent flashes when hovering rapidly
  useEffect(() => {
    services.forEach((service) => {
      if (!service.image) return
      const img = new Image()
      img.src = service.image
    })
  }, [])

  return (
    <Section id="services" tone="deep" className="border-t border-sand/10">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-sand/15 pb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-sand/65">
            02 / Capabilities
          </span>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1.02] text-sand">
            Our Services
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-sand/75">
          Creative and marketing support for brands at every stage.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        {/* Left Sticky Interactive Preview Stage */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="group/preview relative overflow-hidden rounded-3xl border border-sand/15 bg-gradient-to-br from-ocean/60 via-abyss to-abyss p-8 sm:p-10">
            {/* Subtle generative radial depth glow */}
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cobalt/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sand/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-sand/25 bg-sand/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">
                  {active.code} · {active.category}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sand text-abyss">
                  <ActiveIcon size={22} aria-hidden="true" />
                </span>
              </div>

              {/* Service Visual Preview Image Stage — fixed aspect ratio prevents layout shift */}
              <div className="relative my-7 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-sand/15 bg-abyss/80">
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={active.code}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={active.image}
                      alt={active.imageAlt}
                      loading="eager"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover/preview:scale-105 ${
                        active.imagePosition || 'object-center'
                      }`}
                    />
                    {/* Subtle deep-navy vignette overlay for dark luxury consistency */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/55 via-abyss/10 to-ocean/20"
                      aria-hidden="true"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="font-display text-3xl font-medium leading-tight text-sand sm:text-4xl">
                    {active.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-sand/80">
                    {active.text}
                  </p>

                  <div className="mt-8">
                    <MagneticButton href="#contact" variant="primary" cursorLabel="INQUIRE">
                      <span>Discuss {active.category}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Interactive Architectural List */}
        <Reveal>
          <div className="divide-y divide-sand/15 border-y border-sand/15">
            {services.map((service, idx) => {
              const Icon = icons[service.icon]
              const isSelected = idx === activeIndex
              return (
                <button
                  key={service.title}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="SELECT"
                  aria-pressed={isSelected}
                  className={`group flex w-full items-start justify-between gap-6 px-3 py-6 text-left transition-all duration-300 sm:px-5 sm:py-7 ${
                    isSelected ? 'bg-ocean/35' : 'hover:bg-abyss/50'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`mt-1 font-mono text-xs tracking-[0.2em] transition-colors ${
                        isSelected ? 'text-sand' : 'text-sand/40 group-hover:text-sand/75'
                      }`}
                    >
                      {service.code}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-xl font-medium transition-transform duration-300 sm:text-2xl ${
                          isSelected
                            ? 'translate-x-1 text-sand'
                            : 'text-sand/85 group-hover:translate-x-1 group-hover:text-sand'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-sand/65">
                        {service.text}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'border-sand bg-sand text-abyss'
                        : 'border-sand/20 text-sand/70 group-hover:border-sand/50 group-hover:text-sand'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
