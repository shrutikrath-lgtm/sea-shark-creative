import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { about, brand } from '../data/content'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const statementRef = useRef(null)
  const { prefersReducedMotion } = useMotionPreferences()

  useEffect(() => {
    if (prefersReducedMotion || !statementRef.current) return
    const ctx = gsap.context(() => {
      const words = statementRef.current.querySelectorAll('.kinetic-word')
      gsap.fromTo(
        words,
        { opacity: 0.16, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.7,
          },
        }
      )
    }, statementRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const words = about.heading.split(' ')

  return (
    <>
      {/* Kinetic Editorial Ribbon */}
      <div
        className="overflow-hidden border-y border-sand/15 bg-deep py-4"
        aria-hidden="true"
      >
        <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.34em] text-sand/75 motion-reduce:animate-none">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="flex items-center gap-10">
              <span>{brand.manifesto}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-sand/60" />
              <span>{brand.tagline}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-sand/60" />
              <span>{brand.name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-sand/60" />
            </span>
          ))}
        </div>
      </div>

      <Section id="about" tone="abyss">
        <div className="mb-12 flex items-center justify-between border-b border-sand/15 pb-5">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-sand/65">
            {about.eyebrow}
          </span>
          <span className="hidden text-xs uppercase tracking-[0.22em] text-sand/45 sm:inline">
            Clarity · Consistency · Growth
          </span>
        </div>

        {/* Massive Scroll-Scrubbed Kinetic Statement */}
        <h2
          ref={statementRef}
          className="max-w-6xl font-display text-[clamp(2.6rem,6.4vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.03em] text-sand"
        >
          {words.map((word, idx) => (
            <span
              key={idx}
              className={`kinetic-word mr-[0.25em] inline-block ${
                idx >= 2 ? 'italic text-sand-muted' : ''
              }`}
            >
              {word}
            </span>
          ))}
        </h2>

        {/* Asymmetrical Editorial Breakdown */}
        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Reveal variant="clip" className="space-y-6 text-lg leading-relaxed text-sand/80 sm:text-xl">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-4">
              <a
                href="#services"
                data-cursor="SERVICES"
                className="group inline-flex items-center gap-2 border-b border-sand/40 pb-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-sand transition-colors hover:border-sand"
              >
                <span>See How We Build Brands</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-sand/15 border-y border-sand/15">
              {about.points.map((point, index) => (
                <li
                  key={point}
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-deep/50 sm:px-4"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs tracking-[0.2em] text-sand/45 transition-colors group-hover:text-sand">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-xl font-medium text-sand sm:text-2xl">
                      {point}
                    </span>
                  </div>
                  <span
                    className="h-2 w-2 rounded-full border border-sand/40 transition-all duration-300 group-hover:scale-125 group-hover:bg-sand"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </>
  )
}
