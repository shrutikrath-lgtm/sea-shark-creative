import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, RotateCcw } from 'lucide-react'
import Logo from './Logo'
import MagneticButton from './ui/MagneticButton'
import FallbackOceanVisual from './three/FallbackOceanVisual'
import { brand, contact } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

const DigitalOceanCanvas = lazy(() => import('./three/DigitalOceanCanvas'))

export default function Hero({
  introProgressRef,
  introComplete,
  onReplayIntro,
  isMobile,
  prefersReducedMotion,
  webglSupported,
}) {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const scrollProgressRef = useRef(0)

  // Track hero scroll progress for the 3D shark diving & camera parallax
  useEffect(() => {
    const el = sectionRef.current
    if (!el || prefersReducedMotion) return

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
      },
    })

    return () => trigger.kill()
  }, [prefersReducedMotion])

  // Entrance stagger once the intro hands off
  useEffect(() => {
    if (!introComplete || prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' }
      )
    }, contentRef)
    return () => ctx.revert()
  }, [introComplete, prefersReducedMotion])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-abyss/55 pb-10 pt-28 sm:pb-14 sm:pt-32"
    >
      {/* Live 3D Digital Ocean & Abstract Shark Backdrop */}
      <Suspense fallback={<FallbackOceanVisual />}>
        <DigitalOceanCanvas
          introProgressRef={introProgressRef}
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
          webglSupported={webglSupported}
        />
      </Suspense>

      {/* Atmospheric vignette + grain for editorial legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-abyss/90 via-abyss/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-abyss to-transparent"
        aria-hidden="true"
      />
      <div className="ocean-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Main Asymmetrical Editorial Content */}
      <div
        ref={contentRef}
        className={`relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12 transition-opacity duration-500 ${
          introComplete ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Studio Telemetry Row */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 border-b border-sand/15 pb-5">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-sand/75">
            <span className="inline-block h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
            <span>The Digital Ocean</span>
            <span className="text-sand/35">/</span>
            <span className="text-sand/60">{contact.location}</span>
          </div>

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={onReplayIntro}
              data-cursor="REPLAY"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand/65 transition-colors hover:text-sand"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          )}
        </div>

        {/* Center Hero Grid */}
        <div className="my-auto grid items-end gap-12 py-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="hero-stagger mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sand/70">
              {brand.manifesto}
            </p>

            <h1 className="hero-stagger font-display text-[clamp(3rem,7.6vw,7.4rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-sand">
              SEA SHARK
              <span className="block font-light italic text-sand/90">CREATIVE</span>
            </h1>

            <div className="hero-stagger mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-12">
              <p className="font-display text-2xl font-medium text-sand sm:text-3xl">
                {brand.tagline}
              </p>
              <p className="max-w-md text-base leading-relaxed text-sand/75">
                {brand.description}
              </p>
            </div>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="#contact" variant="primary" cursorLabel="CONNECT">
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="#services" variant="secondary" cursorLabel="EXPLORE">
                <span>Explore Our Services</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Compact Brand Crest Medallion — Leaves 3D Shark Stage Unobstructed */}
          <div className="hero-stagger flex flex-col items-start lg:items-end">
            <div className="w-full max-w-[300px] rounded-2xl border border-sand/15 bg-deep/45 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.26em] text-sand/60">
                <span>Brand Identity</span>
                <span>{brand.coordinates}</span>
              </div>
              <div className="my-3 rounded-xl bg-sand px-4 py-3.5 shadow-inner">
                <Logo tone="ocean" className="mx-auto w-full max-w-[168px]" />
              </div>
              <div className="flex items-center justify-between text-[11px] text-sand/75">
                <span>Surat · Creative Studio</span>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="IG"
                  className="font-semibold text-sand hover:underline"
                >
                  {contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Depth Prompt */}
        <div className="hero-stagger flex items-center justify-between border-t border-sand/15 pt-5 text-xs uppercase tracking-[0.24em] text-sand/60">
          <span>00 / Surface Entry</span>
          <a
            href="#about"
            data-cursor="DIVE"
            className="inline-flex items-center gap-2 font-semibold text-sand transition-opacity hover:opacity-80"
          >
            <span>Dive Deeper</span>
            <ArrowDown size={14} className="animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
