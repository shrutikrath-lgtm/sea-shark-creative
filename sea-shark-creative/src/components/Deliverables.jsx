import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import Craft3DIllustration from './craft/Craft3DIllustrations'
import { deliverables as d } from '../data/content'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

gsap.registerPlugin(ScrollTrigger)

function CraftVisual({ motif, index }) {
  return <Craft3DIllustration motif={motif} index={index} />
}

export default function Deliverables() {
  const pinSectionRef = useRef(null)
  const trackRef = useRef(null)
  const { prefersReducedMotion, isMobile } = useMotionPreferences()

  useEffect(() => {
    if (prefersReducedMotion || isMobile) return
    const section = pinSectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const ctx = gsap.context(() => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96)

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth + 240)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    }, pinSectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion, isMobile])

  return (
    <section id="deliverables" className="relative bg-abyss/80 text-sand">
      {/* Pinned Horizontal Gallery Stage on Desktop / Smooth Touch Track on Mobile */}
      <div
        ref={pinSectionRef}
        className="relative flex flex-col justify-center overflow-hidden py-24 lg:min-h-[100svh] lg:py-20"
      >
        <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-sand/15 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-sand/65">
                {d.eyebrow}
              </span>
              <h2 className="mt-3 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4.3rem)] font-medium leading-[1.02] text-sand">
                {d.heading}
              </h2>
            </div>
            <div className="max-w-sm space-y-2 text-sm text-sand/75">
              <p>{d.intro}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-sand/50">
                Scroll or swipe across monthly craft →
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          data-cursor="DRAG"
          className="no-scrollbar flex gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:overflow-visible lg:px-12"
        >
          {d.items.map((item, idx) => (
            <article
              key={item.label}
              className="group relative flex w-[84vw] shrink-0 flex-col justify-between rounded-3xl border border-sand/15 bg-gradient-to-b from-deep to-abyss p-7 transition-colors duration-300 hover:border-sand/45 sm:w-[410px] sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-sand/55">
                  <span>Pillar {String(idx + 1).padStart(2, '0')}</span>
                  <span>{item.note}</span>
                </div>
                <CraftVisual motif={item.motif} index={idx} />
                <div className="mt-7 flex items-baseline gap-4">
                  <span className="font-display text-6xl font-semibold leading-none text-sand sm:text-7xl">
                    {item.count}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-sand">
                    {item.label}
                  </h3>
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand/55">
                  {item.discipline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-sand/75">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}

          {d.showcaseCards.map((card, idx) => (
            <article
              key={card.title}
              className="group relative flex w-[84vw] shrink-0 flex-col justify-between rounded-3xl border border-sand/20 bg-ocean/35 p-7 transition-colors duration-300 hover:border-sand/50 sm:w-[410px] sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-sand/60">
                  <span>{card.code}</span>
                  <span>Studio Scope</span>
                </div>
                <CraftVisual motif={card.motif} index={idx + 4} />
                <h3 className="mt-7 font-display text-3xl font-medium text-sand">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sand/60">
                  {card.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-sand/80">
                  {card.description}
                </p>
              </div>
              <a
                href="#contact"
                data-cursor="ASK"
                className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand hover:underline"
              >
                <span>Request Private Portfolio Deck</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-6 flex w-full max-w-[90rem] flex-wrap items-center justify-between gap-4 px-5 text-xs text-sand/60 sm:px-8 lg:px-12">
          <p>{d.feedNote}</p>
          <p className="italic text-sand/55">{d.portfolioNote}</p>
        </div>
      </div>

      {/* Additional Services Scope Ledger */}
      <div className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <Reveal variant="clip" className="rounded-3xl border border-sand/15 bg-sand p-8 text-charcoal sm:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean/70">
                Tailored Retainers
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold text-ocean sm:text-4xl">
                {d.additionalHeading}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                {d.additionalNote}
              </p>
            </div>

            <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {d.additional.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-ocean/15 pb-3.5 text-base font-medium text-charcoal"
                >
                  <span className="font-mono text-xs font-semibold text-ocean/60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
