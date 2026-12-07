import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react'
import { introSound } from './intro/introAudio'

const Intro3DScene = lazy(() => import('./intro/Intro3DScene'))

function FallbackIntroVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(29,78,216,0.28)_0%,_#040A18_75%)]" />
  )
}

export default function IntroExperience({
  active,
  introProgressRef,
  onNearEnd,
  onComplete,
  prefersReducedMotion,
  isMobile,
  webglSupported,
}) {
  const overlayRef = useRef(null)
  const timelineStateRef = useRef({ time: 0 })
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const gsapTlRef = useRef(null)
  const impactPlayedRef = useRef(false)
  const wavePlayedRef = useRef(false)
  const nearEndFiredRef = useRef(false)

  // Brand Message Refs ("IS YOUR BRAND READY TO MAKE WAVES?" / "SO ARE WE. WE ARE SEA SHARK CREATIVE.")
  const brandMsgGroupRef = useRef(null)
  const headlineRef = useRef(null)
  const waveSweepRef = useRef(null)
  const supportLineRef = useRef(null)

  // Final Logo Transformation Slate + Sequential Exact /logo.png Clips
  const studioBgRef = useRef(null)
  const logoSharkRef = useRef(null)
  const logoSeaSharkRef = useRef(null)
  const logoCreativeRef = useRef(null)

  const [soundEnabled, setSoundEnabled] = useState(false)
  const [studioLightActive, setStudioLightActive] = useState(false)

  useEffect(() => {
    if (!active) return

    if (prefersReducedMotion) {
      introProgressRef.current = 1
      onNearEnd?.()
      onComplete()
      return
    }

    impactPlayedRef.current = false
    wavePlayedRef.current = false
    nearEndFiredRef.current = false
    setStudioLightActive(false)
    timelineStateRef.current.time = 0
    introProgressRef.current = 0

    const TOTAL_DURATION = 7.15

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          introProgressRef.current = 1
          onComplete()
        },
      })
      gsapTlRef.current = tl

      // Master ~7.15s Continuous Timeline
      tl.to(
        timelineStateRef.current,
        {
          time: TOTAL_DURATION,
          duration: TOTAL_DURATION,
          ease: 'none',
          onUpdate: () => {
            const t = timelineStateRef.current.time
            introProgressRef.current = Math.min(1, t / TOTAL_DURATION)

            if (t >= 2.62 && !impactPlayedRef.current) {
              impactPlayedRef.current = true
              introSound.playImpact()
            }
            if (t >= 3.22 && !wavePlayedRef.current) {
              wavePlayedRef.current = true
              introSound.playWaveReveal()
            }
            if (t >= 5.75) {
              setStudioLightActive(true)
            }
            if (t >= 6.0 && !nearEndFiredRef.current) {
              nearEndFiredRef.current = true
              onNearEnd?.()
            }
          },
        },
        0
      )

      // Brand Message Reveal (3.16s -> 5.58s, held crisp & legible for ~2.3s)
      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 24, scale: 0.96, filter: 'blur(6px)' },
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.44, ease: 'power3.out' },
        3.16
      )
      tl.fromTo(
        waveSweepRef.current,
        { scaleX: 0, opacity: 0.75 },
        { scaleX: 1, opacity: 0, duration: 0.65, ease: 'power2.inOut' },
        3.3
      )
      tl.fromTo(
        supportLineRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        3.48
      )
      tl.to(
        brandMsgGroupRef.current,
        { opacity: 0, y: -16, duration: 0.34, ease: 'power2.in' },
        5.38
      )

      // Clean Champagne-Pearl Studio Atmosphere for Official Navy /logo.png Reveal
      tl.fromTo(
        studioBgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.inOut' },
        5.72
      )

      // Official Transparent Sea Shark Creative Logo Sequence (Emblem -> SEA SHARK -> CREATIVE)
      tl.fromTo(
        logoSharkRef.current,
        { opacity: 0, scale: 0.94, y: 6 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power3.out' },
        5.94
      )
      tl.fromTo(
        logoSeaSharkRef.current,
        { opacity: 0, y: 12, clipPath: 'inset(70.5% 0 29.5% 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(70.5% 0 13.5% 0)', duration: 0.26, ease: 'power3.out' },
        6.18
      )
      tl.fromTo(
        logoCreativeRef.current,
        { opacity: 0, y: 10, clipPath: 'inset(87.5% 0 12.5% 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(87.5% 0 0% 0)', duration: 0.26, ease: 'power3.out' },
        6.38
      )

      // Seamless Cross-Dissolve into Live Deep-Navy Underwater Website
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        6.7
      )
    }, overlayRef)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleSkip()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      ctx.revert()
    }
  }, [active, prefersReducedMotion])

  const updatePointer = (clientX, clientY) => {
    pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1
    pointerRef.current.y = -((clientY / window.innerHeight) * 2 - 1)
    pointerRef.current.active = true
  }

  const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY)
  const handleTouchMove = (e) => {
    const touch = e.touches?.[0]
    if (touch) updatePointer(touch.clientX, touch.clientY)
  }

  const handleSkip = () => {
    if (gsapTlRef.current) gsapTlRef.current.kill()
    onNearEnd?.()
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.34,
      ease: 'power2.out',
      onComplete: () => {
        introProgressRef.current = 1
        onComplete()
      },
    })
  }

  const handleToggleSound = () => {
    const next = introSound.toggle()
    setSoundEnabled(next)
  }

  if (!active) return null

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Sea Shark Creative interactive brand entrance"
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      className="fixed inset-0 z-[95] flex flex-col justify-between overflow-hidden bg-[#040B1A] px-5 py-6 sm:px-10 sm:py-8"
    >
      <div className="absolute inset-0">
        {webglSupported ? (
          <Suspense fallback={<FallbackIntroVisual />}>
            <Intro3DScene
              pointerRef={pointerRef}
              timelineRef={timelineStateRef}
              isMobile={isMobile}
              fallback={<FallbackIntroVisual />}
            />
          </Suspense>
        ) : (
          <FallbackIntroVisual />
        )}
      </div>

      {/* Soft Luminous Champagne-Ivory Transition Backdrop for Official Brand Logo */}
      <div
        ref={studioBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, #FCF9F3 0%, #F5E8D6 56%, #E3D6C4 100%)',
        }}
      >
        <div className="ocean-grain absolute inset-0 opacity-25" />
      </div>

      {/* Top Controls Bar */}
      <div className="relative z-30 flex items-center justify-between gap-4">
        <div
          className={`flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 sm:text-[11px] ${
            studioLightActive ? 'text-ocean/75' : 'text-sky-200/75'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 animate-pulse rounded-full ${
              studioLightActive ? 'bg-ocean' : 'bg-sky-400'
            }`}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">Move cursor to ripple surface</span>
          <span className="sm:hidden">Touch to ripple surface</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Mute intro sound' : 'Enable subtle intro sound'}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md transition-colors ${
              studioLightActive
                ? 'border-ocean/25 bg-sand/85 text-ocean hover:border-ocean'
                : 'border-sky-300/25 bg-[#040B1A]/70 text-sky-100/85 hover:border-sky-300/60 hover:text-white'
            }`}
          >
            {soundEnabled ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={handleSkip}
            data-cursor="SKIP"
            className={`group inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md transition-colors ${
              studioLightActive
                ? 'border-ocean/35 bg-ocean text-sand hover:bg-abyss'
                : 'border-sand/35 bg-[#040B1A]/80 text-sand hover:border-sand hover:bg-sand hover:text-abyss'
            }`}
          >
            <span>Skip Intro</span>
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Center Stage */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-6xl flex-1 items-start pt-4 md:items-center md:justify-center md:pt-0">
        {/* Foreground Mascot Brand Reveal Copy (Readable >= 2.3s; top-stacked on mobile above mascot) */}
        <div
          ref={brandMsgGroupRef}
          className="flex w-full flex-col items-center justify-start text-center md:items-end md:justify-center md:pr-6 md:text-right"
        >
          <div className="relative max-w-sm sm:max-w-xl lg:max-w-2xl">
            <div
              ref={waveSweepRef}
              className="pointer-events-none absolute -inset-x-6 inset-y-2 origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-600/0 via-sky-400/25 to-cyan-300/0 blur-md"
              aria-hidden="true"
            />
            <h2
              ref={headlineRef}
              className="font-display text-[clamp(1.72rem,4.5vw,4.1rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#F7EFE2] opacity-0 drop-shadow-[0_12px_32px_rgba(4,10,24,0.9)]"
            >
              IS YOUR BRAND READY
              <span className="mt-1 block italic text-[#F2E5D0]">TO MAKE WAVES?</span>
            </h2>
          </div>
          <p
            ref={supportLineRef}
            className="mt-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E6EEF9]/95 opacity-0 drop-shadow-[0_4px_14px_rgba(4,10,24,0.85)] sm:mt-5 sm:text-sm sm:tracking-[0.26em]"
          >
            SO WE ARE.....
          </p>
        </div>

        {/* Sequential Exact Original Sea Shark Creative Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative aspect-[2/1] w-[min(86vw,560px)] drop-shadow-[0_18px_36px_rgba(11,45,112,0.14)]">
            <img
              ref={logoSharkRef}
              src="/logo.png"
              alt="Sea Shark Creative emblem"
              width="1774"
              height="887"
              style={{ clipPath: 'inset(0% 0% 30.5% 0%)' }}
              className="absolute inset-0 h-full w-full object-contain opacity-0"
            />
            <img
              ref={logoSeaSharkRef}
              src="/logo.png"
              alt="SEA SHARK"
              width="1774"
              height="887"
              style={{ clipPath: 'inset(70.5% 0% 29.5% 0%)' }}
              className="absolute inset-0 h-full w-full object-contain opacity-0"
            />
            <img
              ref={logoCreativeRef}
              src="/logo.png"
              alt="CREATIVE"
              width="1774"
              height="887"
              style={{ clipPath: 'inset(87.5% 0% 12.5% 0%)' }}
              className="absolute inset-0 h-full w-full object-contain opacity-0"
            />
          </div>
        </div>
      </div>

      {/* Bottom Minimal Status */}
      <div
        className={`relative z-30 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] transition-colors duration-300 ${
          studioLightActive ? 'text-ocean/60' : 'text-sky-200/50'
        }`}
      >
        <span>Creativity · Digital Power · Brand Growth</span>
        <span>Press Esc to skip</span>
      </div>
    </div>
  )
}
