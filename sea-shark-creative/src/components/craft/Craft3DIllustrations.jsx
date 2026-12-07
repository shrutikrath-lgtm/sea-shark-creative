import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

/**
 * Interactive 3D perspective stage shared by all 7 Monthly Craft & Selected Services cards.
 * Preserves the exact `h-44 w-full overflow-hidden rounded-2xl` container dimensions.
 */
function Stage3D({ children, floatConfig, index = 0 }) {
  const stageRef = useRef(null)
  const { prefersReducedMotion } = useMotionPreferences()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0, hovered: false })

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    setTilt({
      rx: -ny * 7,
      ry: nx * 9,
      px: nx * 8,
      py: ny * 6,
      hovered: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0, hovered: false })
  }

  return (
    <motion.div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '900px' }}
      className="group/stage relative h-44 w-full overflow-hidden rounded-2xl border border-[#F2E5D0]/15 bg-[#050D1D]"
    >
      {/* Ambient studio radial depth lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 25%, rgba(28, 63, 130, 0.34) 0%, rgba(11, 27, 56, 0.65) 55%, #050D1D 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle metallic horizon floor shadow */}
      <div
        className="pointer-events-none absolute inset-x-8 bottom-2 h-5 rounded-full bg-black/55 blur-md"
        aria-hidden="true"
      />

      {/* Specular diagonal reflection sweep on hover */}
      <div
        className="pointer-events-none absolute -inset-y-10 -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-[#F2E5D0]/[0.07] to-transparent opacity-0 transition-all duration-700 group-hover/stage:left-[120%] group-hover/stage:opacity-100"
        aria-hidden="true"
      />

      {/* Interactive 3D Floating World */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : {
                y: tilt.hovered ? -2 : floatConfig.y,
                rotateZ: tilt.hovered ? 0 : floatConfig.rz,
              }
        }
        transition={
          tilt.hovered
            ? { duration: 0.25, ease: 'easeOut' }
            : {
                duration: floatConfig.duration,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }
        }
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.hovered ? 1.04 : 1})`,
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative z-10 flex h-full w-full items-center justify-center p-3"
      >
        {children({ tilt, prefersReducedMotion })}
      </motion.div>
    </motion.div>
  )
}

/* ============================================================================
   CARD 01 — REELS: 3D Cinema Camera, Rotating Film Reel & Frosted Play Medallion
   ============================================================================ */
function Reels3DIllustration({ tilt, prefersReducedMotion }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Back plane: floating film strip arc & light beam */}
      <div
        style={{ transform: `translate3d(${tilt.px * -0.45}px, ${tilt.py * -0.4}px, -16px)` }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 320 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="reelBeam" x1="175" y1="68" x2="295" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2E5D0" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7DA3EB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="spoolGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D4DDF0" />
              <stop offset="55%" stopColor="#4F6FA8" />
              <stop offset="100%" stopColor="#0B1B38" />
            </linearGradient>
          </defs>
          {/* Subtle projection light cone from lens */}
          <polygon points="182,68 302,22 302,118 182,84" fill="url(#reelBeam)" />
          {/* Background film reel ring */}
          <g transform="translate(88 46)">
            <circle cx="0" cy="0" r="24" fill="#0B1B38" stroke="url(#spoolGrad)" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="7" fill="#050D1D" stroke="#C8D3E6" strokeWidth="1.2" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 15}
                cy={Math.sin((deg * Math.PI) / 180) * 15}
                r="3.2"
                fill="#050D1D"
                stroke="#7DA3EB"
                strokeOpacity="0.5"
                strokeWidth="0.9"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Mid plane: 3D Cinema Camera Rig & Coated Lens */}
      <div
        style={{ transform: `translate3d(${tilt.px * 0.25}px, ${tilt.py * 0.25}px, 14px)` }}
        className="relative"
      >
        <svg viewBox="0 0 260 130" className="h-[132px] w-[264px] drop-shadow-[0_14px_18px_rgba(0,0,0,0.6)]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="camBody" x1="40" y1="30" x2="160" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1A3263" />
              <stop offset="45%" stopColor="#0B1B38" />
              <stop offset="100%" stopColor="#050D1D" />
            </linearGradient>
            <linearGradient id="silverTrim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F2E5D0" />
              <stop offset="48%" stopColor="#B9C7DF" />
              <stop offset="100%" stopColor="#3B5380" />
            </linearGradient>
            <radialGradient id="lensGlass" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#7DA3EB" stopOpacity="0.85" />
              <stop offset="42%" stopColor="#183A7A" />
              <stop offset="85%" stopColor="#050D1D" />
              <stop offset="100%" stopColor="#F2E5D0" stopOpacity="0.5" />
            </radialGradient>
          </defs>

          {/* Top handle */}
          <path d="M78 36 L86 24 H134 L140 36" stroke="url(#silverTrim)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Rear reel magazine */}
          <motion.g
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '88px', originY: '36px' }}
          >
            <circle cx="88" cy="36" r="14" fill="#0B1B38" stroke="url(#silverTrim)" strokeWidth="1.6" />
            <circle cx="88" cy="36" r="3.5" fill="#F2E5D0" />
          </motion.g>

          {/* Camera 3D extruded body */}
          <rect x="58" y="42" width="96" height="58" rx="10" fill="url(#camBody)" stroke="url(#silverTrim)" strokeWidth="1.3" />
          {/* Top bevel edge */}
          <path d="M68 42 H144" stroke="#F2E5D0" strokeOpacity="0.4" strokeWidth="1" />
          {/* Side accent plate */}
          <rect x="68" y="54" width="44" height="32" rx="5" fill="#050D1D" stroke="#4F6FA8" strokeOpacity="0.45" />
          <circle cx="78" cy="64" r="2.6" fill="#F2E5D0" />
          <line x1="86" y1="64" x2="104" y2="64" stroke="#7DA3EB" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="76" y1="74" x2="104" y2="74" stroke="#C8D3E6" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />

          {/* Matte box & multi-ring lens barrel */}
          <rect x="148" y="50" width="22" height="42" rx="4" fill="#0B1B38" stroke="url(#silverTrim)" strokeWidth="1.3" />
          <path d="M168 44 L194 40 V102 L168 98 Z" fill="url(#camBody)" stroke="url(#silverTrim)" strokeWidth="1.3" />
          {/* Lens glass element */}
          <ellipse cx="192" cy="71" rx="9" ry="26" fill="url(#lensGlass)" stroke="#F2E5D0" strokeOpacity="0.6" strokeWidth="1.2" />
          <ellipse cx="189" cy="64" rx="2.5" ry="7" fill="#F2E5D0" fillOpacity="0.45" />

          {/* Tripod mounting base */}
          <rect x="92" y="100" width="28" height="7" rx="2" fill="#B9C7DF" fillOpacity="0.85" />
        </svg>
      </div>

      {/* Fore plane: Frosted Glass REC Badge & Play Button */}
      <div
        style={{ transform: `translate3d(${tilt.px * 0.75}px, ${tilt.py * 0.75}px, 34px)` }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-5 top-3 flex items-center gap-1.5 rounded-full border border-[#F2E5D0]/25 bg-[#0B1B38]/80 px-2.5 py-1 backdrop-blur-md shadow-lg">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F2E5D0]" />
          <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-[#F2E5D0]">REC · 4K</span>
        </div>

        <div className="absolute bottom-3.5 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#F2E5D0]/45 bg-[#F2E5D0]/15 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 text-[#F2E5D0]" fill="currentColor" aria-hidden="true">
            <path d="M7 5.5v13l11-6.5-11-6.5z" />
          </svg>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   CARD 02 — STATIC POSTS: 3 Floating Editorial Canvases, Typography & Palette
   ============================================================================ */
function StaticPosts3DIllustration({ tilt }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Left Post: Editorial Typography Layout */}
      <div
        style={{
          transform: `translate3d(${-74 + tilt.px * 0.25}px, ${6 + tilt.py * 0.2}px, -4px) rotateY(14deg) rotateZ(-7deg)`,
        }}
        className="absolute h-[94px] w-[78px] rounded-xl border border-[#C8D3E6]/25 bg-gradient-to-br from-[#0B1B38] to-[#050D1D] p-2.5 shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
      >
        <span className="font-display text-xl font-semibold leading-none text-[#F2E5D0]">Aa</span>
        <div className="mt-2 space-y-1.5">
          <div className="h-1 w-10 rounded-full bg-[#F2E5D0]/55" />
          <div className="h-1 w-12 rounded-full bg-[#7DA3EB]/35" />
          <div className="h-1 w-8 rounded-full bg-[#7DA3EB]/25" />
        </div>
        <div className="mt-3 flex items-center gap-1">
          <span className="h-2 w-2 rounded-full border border-[#F2E5D0]/50" />
          <span className="h-0.5 flex-1 bg-[#F2E5D0]/20" />
        </div>
      </div>

      {/* Right Post: Layout Grid & Geometric Balance */}
      <div
        style={{
          transform: `translate3d(${74 + tilt.px * 0.35}px, ${8 + tilt.py * 0.25}px, 4px) rotateY(-14deg) rotateZ(7deg)`,
        }}
        className="absolute h-[94px] w-[78px] rounded-xl border border-[#F2E5D0]/25 bg-gradient-to-br from-[#11264D] to-[#050D1D] p-2.5 shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
      >
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-7 rounded-md bg-[#F2E5D0]/85" />
          <div className="h-7 rounded-md border border-[#7DA3EB]/40 bg-[#050D1D]/70" />
        </div>
        <div className="mt-2 h-7 rounded-md border border-[#F2E5D0]/20 bg-[#0B1B38]/80 p-1">
          <svg viewBox="0 0 60 18" className="h-full w-full text-[#F2E5D0]" fill="none" aria-hidden="true">
            <path d="M2 14 C16 4, 34 15, 58 4" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>
      </div>

      {/* Center Hero Post: Warm Ivory & Navy Composition */}
      <div
        style={{
          transform: `translate3d(${tilt.px * 0.5}px, ${-4 + tilt.py * 0.4}px, 22px)`,
        }}
        className="relative h-[106px] w-[92px] overflow-hidden rounded-xl border border-[#F2E5D0]/50 bg-[#F2E5D0] p-2.5 text-[#050D1D] shadow-[0_20px_36px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between text-[7px] font-bold uppercase tracking-widest text-[#0B1B38]/70">
          <span>02</span>
          <span>POST</span>
        </div>
        <div className="mt-1.5 h-11 w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#0B1B38] to-[#050D1D] p-1.5">
          <div className="h-full w-full rounded border border-[#F2E5D0]/25 flex items-center justify-center">
            <div className="h-5 w-5 rounded-full bg-gradient-to-tr from-[#F2E5D0] to-[#9FB5DC] shadow-sm" />
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="h-1.5 w-10 rounded-full bg-[#050D1D]" />
          <div className="h-1.5 w-4 rounded-full bg-[#0B1B38]/40" />
        </div>
      </div>

      {/* Foreground Floating Color Swatches & Vector Node */}
      <div
        style={{ transform: `translate3d(${tilt.px * 0.8}px, ${tilt.py * 0.7}px, 38px)` }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute bottom-2.5 left-6 flex items-center gap-1.5 rounded-full border border-[#C8D3E6]/25 bg-[#0B1B38]/85 px-2.5 py-1.5 backdrop-blur-md shadow-lg">
          {['#050D1D', '#183A7A', '#7DA3EB', '#C8D3E6', '#F2E5D0'].map((hex) => (
            <span
              key={hex}
              className="h-2.5 w-2.5 rounded-full border border-white/20"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        {/* Vector bezier pen node */}
        <div className="absolute right-6 top-3 flex items-center gap-1 rounded-lg border border-[#F2E5D0]/30 bg-[#0B1B38]/80 px-2 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F2E5D0]" />
          <span className="h-px w-4 bg-[#7DA3EB]" />
          <span className="h-1.5 w-1.5 rounded-full border border-[#F2E5D0]" />
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   CARD 03 — CAROUSEL POSTS: Overlapping 3D Editorial Slides + Navigation Arrow
   ============================================================================ */
function Carousel3DIllustration({ tilt }) {
  const slides = [
    { offset: -64, z: -20, opacity: 0.45, bg: 'from-[#091836] to-[#050D1D]', label: '01' },
    { offset: -26, z: 0, opacity: 0.72, bg: 'from-[#0E244D] to-[#050D1D]', label: '02' },
    { offset: 14, z: 18, opacity: 0.95, bg: 'from-[#16346B] to-[#0B1B38]', label: '03', active: true },
    { offset: 54, z: 34, opacity: 1, bg: 'from-[#F2E5D0] to-[#DFCEB2]', label: '04', ivory: true },
  ]

  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {slides.map((s, idx) => (
        <div
          key={s.label}
          style={{
            transform: `translate3d(${s.offset + tilt.px * (0.18 * (idx + 1))}px, ${
              (idx - 1.5) * -3 + tilt.py * (0.15 * (idx + 1))
            }px, ${s.z}px) rotateY(-22deg)`,
            opacity: s.opacity,
          }}
          className={`absolute flex h-[106px] w-[82px] flex-col justify-between rounded-xl border bg-gradient-to-br p-2.5 shadow-[0_14px_26px_rgba(0,0,0,0.6)] ${
            s.ivory
              ? 'border-[#F2E5D0] text-[#050D1D]'
              : 'border-[#C8D3E6]/30 text-[#F2E5D0]'
          } ${s.bg}`}
        >
          <div className="flex items-center justify-between font-mono text-[8px] opacity-70">
            <span>{s.label}</span>
            <span>•••</span>
          </div>
          <div className="space-y-1.5">
            <div
              className={`h-8 w-full rounded-md ${
                s.ivory ? 'bg-[#0B1B38]/15 border border-[#0B1B38]/20' : 'bg-[#F2E5D0]/10 border border-[#F2E5D0]/15'
              }`}
            />
            <div className={`h-1.5 w-10 rounded-full ${s.ivory ? 'bg-[#050D1D]' : 'bg-[#F2E5D0]/70'}`} />
            <div className={`h-1 w-7 rounded-full ${s.ivory ? 'bg-[#0B1B38]/40' : 'bg-[#7DA3EB]/40'}`} />
          </div>
        </div>
      ))}

      {/* Foreground 3D Navigation Arrow Pill */}
      <div
        style={{ transform: `translate3d(${92 + tilt.px * 0.8}px, ${22 + tilt.py * 0.7}px, 46px)` }}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2E5D0]/60 bg-[#0B1B38]/90 text-[#F2E5D0] backdrop-blur-md shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Pagination indicator */}
      <div
        style={{ transform: `translate3d(${-56 + tilt.px * 0.45}px, ${56 + tilt.py * 0.35}px, 32px)` }}
        className="flex items-center gap-1.5 rounded-full border border-[#F2E5D0]/20 bg-[#050D1D]/85 px-2.5 py-1 backdrop-blur-md"
      >
        <span className="h-1 w-3.5 rounded-full bg-[#F2E5D0]" />
        <span className="h-1 w-1 rounded-full bg-[#F2E5D0]/35" />
        <span className="h-1 w-1 rounded-full bg-[#F2E5D0]/35" />
      </div>
    </div>
  )
}

/* ============================================================================
   CARD 04 — STORIES: Layered Vertical Smartphone Story Frames
   ============================================================================ */
function Stories3DIllustration({ tilt }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Left Phone Frame */}
      <div
        style={{
          transform: `translate3d(${-64 + tilt.px * 0.2}px, ${6 + tilt.py * 0.2}px, -10px) rotateY(18deg) rotateZ(-5deg)`,
        }}
        className="absolute flex h-[112px] w-[62px] flex-col justify-between rounded-[14px] border border-[#C8D3E6]/25 bg-gradient-to-b from-[#0E244D] to-[#050D1D] p-1.5 shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
      >
        <div className="flex gap-1">
          <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]" />
          <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]/30" />
        </div>
        <div className="h-14 rounded-lg border border-[#7DA3EB]/25 bg-[#050D1D]/70 p-1.5">
          <div className="h-full w-full rounded bg-gradient-to-tr from-[#0B1B38] to-[#3B64B5]/40" />
        </div>
        <div className="h-3 rounded-full border border-[#F2E5D0]/20 bg-[#050D1D]/60" />
      </div>

      {/* Right Phone Frame */}
      <div
        style={{
          transform: `translate3d(${64 + tilt.px * 0.35}px, ${6 + tilt.py * 0.25}px, -4px) rotateY(-18deg) rotateZ(5deg)`,
        }}
        className="absolute flex h-[112px] w-[62px] flex-col justify-between rounded-[14px] border border-[#C8D3E6]/25 bg-gradient-to-b from-[#0E244D] to-[#050D1D] p-1.5 shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
      >
        <div className="flex gap-1">
          <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]" />
          <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]" />
        </div>
        <div className="space-y-1.5">
          <div className="h-7 rounded-md bg-[#F2E5D0]/85" />
          <div className="h-5 rounded-md border border-[#F2E5D0]/25 bg-[#0B1B38]" />
        </div>
        <div className="flex justify-end">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F2E5D0]/70" />
        </div>
      </div>

      {/* Center Hero Smartphone Story */}
      <div
        style={{
          transform: `translate3d(${tilt.px * 0.55}px, ${-2 + tilt.py * 0.45}px, 24px)`,
        }}
        className="relative flex h-[126px] w-[72px] flex-col justify-between rounded-[16px] border border-[#F2E5D0]/55 bg-gradient-to-b from-[#132C5C] via-[#0B1B38] to-[#050D1D] p-2 shadow-[0_22px_38px_rgba(0,0,0,0.7)]"
      >
        {/* Top story progress bars + profile dot */}
        <div>
          <div className="flex gap-1">
            <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]" />
            <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]" />
            <span className="h-0.5 flex-1 rounded-full bg-[#F2E5D0]/30" />
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-[#F2E5D0] bg-[#0B1B38]" />
            <span className="h-1 w-7 rounded-full bg-[#F2E5D0]/80" />
          </div>
        </div>

        {/* Center story preview card */}
        <div className="my-1 flex flex-1 items-center justify-center rounded-xl border border-[#F2E5D0]/20 bg-[#050D1D]/75 p-1.5">
          <svg viewBox="0 0 48 48" className="h-8 w-8 text-[#F2E5D0]" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="14" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />
            <path d="M12 28 C18 16, 30 16, 36 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="24" cy="18" r="2.5" fill="currentColor" />
          </svg>
        </div>

        {/* Bottom reply bar */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="h-3.5 flex-1 rounded-full border border-[#F2E5D0]/25 bg-[#050D1D]/70" />
          <span className="h-3 w-3 rounded-full bg-[#F2E5D0]" />
        </div>
      </div>

      {/* Floating Story Sticker Layer */}
      <div
        style={{ transform: `translate3d(${56 + tilt.px * 0.85}px, ${-34 + tilt.py * 0.7}px, 40px)` }}
        className="rounded-lg border border-[#F2E5D0]/35 bg-[#F2E5D0]/15 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-[#F2E5D0] backdrop-blur-md shadow-lg"
      >
        24H PULSE
      </div>
    </div>
  )
}

/* ============================================================================
   CARD 05 — LOGO DESIGN & BRANDING: Navy & Ivory Cards, Box & Embossed Crest
   ============================================================================ */
function Branding3DIllustration({ tilt }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Rear 3D Packaging Box */}
      <div
        style={{
          transform: `translate3d(${-56 + tilt.px * 0.25}px, ${-4 + tilt.py * 0.2}px, -4px) rotateY(18deg) rotateX(6deg)`,
        }}
        className="absolute flex h-[92px] w-[76px] flex-col justify-between rounded-xl border border-[#C8D3E6]/30 bg-gradient-to-br from-[#0E244D] to-[#050D1D] p-3 shadow-[0_18px_30px_rgba(0,0,0,0.65)]"
      >
        <div className="h-px w-full bg-gradient-to-r from-[#F2E5D0]/50 to-transparent" />
        <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#F2E5D0]/40">
          <div className="h-3.5 w-3.5 rotate-45 border border-[#F2E5D0]" />
        </div>
        <div className="mx-auto h-1 w-8 rounded-full bg-[#F2E5D0]/50" />
      </div>

      {/* Warm Ivory Business Card */}
      <div
        style={{
          transform: `translate3d(${34 + tilt.px * 0.4}px, ${-14 + tilt.py * 0.35}px, 14px) rotateY(-12deg) rotateZ(-5deg)`,
        }}
        className="absolute flex h-[64px] w-[104px] flex-col justify-between rounded-xl border border-[#F2E5D0] bg-gradient-to-br from-[#F2E5D0] to-[#DECBB0] p-3 text-[#050D1D] shadow-[0_16px_28px_rgba(0,0,0,0.55)]"
      >
        <div className="flex items-center justify-between">
          <span className="h-3 w-3 rounded-full bg-[#0B1B38]" />
          <span className="font-mono text-[7px] font-bold tracking-widest text-[#0B1B38]/70">IDENTITY</span>
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-12 rounded-full bg-[#050D1D]" />
          <div className="h-1 w-8 rounded-full bg-[#0B1B38]/45" />
        </div>
      </div>

      {/* Midnight Navy Foil Card */}
      <div
        style={{
          transform: `translate3d(${16 + tilt.px * 0.65}px, ${22 + tilt.py * 0.5}px, 28px) rotateY(-8deg) rotateZ(4deg)`,
        }}
        className="relative flex h-[66px] w-[108px] items-center justify-between rounded-xl border border-[#C8D3E6]/45 bg-gradient-to-br from-[#0B1B38] to-[#050D1D] px-3.5 shadow-[0_20px_36px_rgba(0,0,0,0.75)]"
      >
        {/* Embossed Geometric Logo Crest */}
        <svg viewBox="0 0 40 40" className="h-9 w-9 text-[#F2E5D0]" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />
          <path d="M9 24 C14 13, 25 11, 31 20 C24 19, 17 22, 13 27 Z" fill="currentColor" />
        </svg>
        <div className="space-y-1.5 text-right">
          <div className="ml-auto h-1.5 w-10 rounded-full bg-[#F2E5D0]" />
          <div className="ml-auto h-1 w-7 rounded-full bg-[#C8D3E6]/50" />
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   CARD 06 — WEBSITE DESIGN: 3D Floating Laptop Browser + Responsive Mobile UI
   ============================================================================ */
function Website3DIllustration({ tilt }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Floating Laptop / Browser Frame */}
      <div
        style={{
          transform: `translate3d(${-14 + tilt.px * 0.35}px, ${-4 + tilt.py * 0.3}px, 12px) rotateY(-11deg) rotateX(6deg)`,
        }}
        className="relative h-[108px] w-[184px] overflow-hidden rounded-xl border border-[#C8D3E6]/35 bg-gradient-to-b from-[#0E244D] to-[#050D1D] shadow-[0_22px_38px_rgba(0,0,0,0.7)]"
      >
        {/* Browser chrome bar */}
        <div className="flex items-center justify-between border-b border-[#F2E5D0]/10 bg-[#050D1D]/80 px-2.5 py-1.5">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2E5D0]/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#7DA3EB]/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#7DA3EB]/25" />
          </div>
          <div className="h-1.5 w-16 rounded-full bg-[#F2E5D0]/15" />
        </div>

        {/* Website Hero Inside Browser */}
        <div className="grid grid-cols-[1.2fr_0.8fr] gap-2 p-3">
          <div className="space-y-2">
            <div className="h-1.5 w-8 rounded-full bg-[#7DA3EB]/60" />
            <div className="h-2.5 w-20 rounded-sm bg-[#F2E5D0]" />
            <div className="h-2 w-14 rounded-sm bg-[#F2E5D0]/70" />
            <div className="pt-1">
              <span className="inline-block h-3.5 w-12 rounded-full bg-[#F2E5D0]" />
            </div>
          </div>
          <div className="flex items-center justify-center rounded-lg border border-[#F2E5D0]/20 bg-[#050D1D]/65 p-1.5">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#0B1B38] via-[#2C55A3] to-[#F2E5D0]/80" />
          </div>
        </div>
      </div>

      {/* Floating Responsive Smartphone */}
      <div
        style={{
          transform: `translate3d(${78 + tilt.px * 0.75}px, ${14 + tilt.py * 0.65}px, 34px) rotateY(-6deg)`,
        }}
        className="absolute flex h-[92px] w-[50px] flex-col justify-between rounded-[12px] border border-[#F2E5D0]/55 bg-[#050D1D] p-1.5 shadow-[0_18px_32px_rgba(0,0,0,0.8)]"
      >
        <div className="mx-auto h-1 w-5 rounded-full bg-[#C8D3E6]/35" />
        <div className="space-y-1.5 rounded-lg bg-[#0B1B38] p-1.5">
          <div className="h-1.5 w-6 rounded-full bg-[#F2E5D0]" />
          <div className="h-6 rounded bg-gradient-to-br from-[#2C55A3]/60 to-[#050D1D]" />
          <div className="h-2 w-7 rounded-full bg-[#F2E5D0]/85" />
        </div>
        <div className="mx-auto h-0.5 w-4 rounded-full bg-[#F2E5D0]/40" />
      </div>
    </div>
  )
}

/* ============================================================================
   CARD 07 — META ADS MANAGEMENT: Dimensional Analytics, Targeting & 3D Loop
   ============================================================================ */
function MetaAds3DIllustration({ tilt }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Main Glass Analytics Card */}
      <div
        style={{
          transform: `translate3d(${-26 + tilt.px * 0.3}px, ${-2 + tilt.py * 0.25}px, 10px) rotateY(10deg)`,
        }}
        className="relative flex h-[104px] w-[156px] flex-col justify-between rounded-xl border border-[#C8D3E6]/30 bg-gradient-to-br from-[#0E244D]/95 to-[#050D1D]/95 p-3 backdrop-blur-md shadow-[0_18px_34px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.18em] text-[#C8D3E6]/75">
          <span>Campaigns</span>
          <span className="text-[#F2E5D0]">ROAS</span>
        </div>

        {/* Rising 3D Metric Bars */}
        <div className="flex h-12 items-end gap-2 pt-2">
          {[32, 46, 40, 65, 58, 86, 100].map((pct, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${pct}%`,
                background:
                  i >= 5
                    ? 'linear-gradient(180deg, #F2E5D0 0%, #7DA3EB 100%)'
                    : 'linear-gradient(180deg, #4F7BD4 0%, #0B1B38 100%)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating Audience Targeting Radar Card */}
      <div
        style={{
          transform: `translate3d(${68 + tilt.px * 0.65}px, ${-22 + tilt.py * 0.55}px, 28px) rotateY(-8deg)`,
        }}
        className="absolute flex h-[54px] w-[82px] items-center justify-between rounded-xl border border-[#F2E5D0]/35 bg-[#0B1B38]/90 px-2.5 backdrop-blur-md shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#F2E5D0]" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="#7DA3EB" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="7" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        </svg>
        <div className="space-y-1">
          <div className="h-1 w-6 rounded-full bg-[#F2E5D0]" />
          <div className="h-1 w-4 rounded-full bg-[#7DA3EB]/60" />
        </div>
      </div>

      {/* Foreground 3D Sculpted Infinity Ad Symbol */}
      <div
        style={{
          transform: `translate3d(${62 + tilt.px * 0.85}px, ${28 + tilt.py * 0.7}px, 40px)`,
        }}
        className="absolute flex h-[46px] w-[76px] items-center justify-center rounded-2xl border border-[#F2E5D0]/45 bg-gradient-to-br from-[#16346B] to-[#050D1D] shadow-[0_14px_28px_rgba(0,0,0,0.75)]"
      >
        <svg viewBox="0 0 64 32" className="h-6 w-12" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="metaLoop" x1="6" y1="6" x2="58" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2E5D0" />
              <stop offset="50%" stopColor="#8BB0F4" />
              <stop offset="100%" stopColor="#C8D3E6" />
            </linearGradient>
          </defs>
          <path
            d="M21 8C14.5 8 10 12.2 10 16.5C10 21 14 24 19.5 24C25.5 24 29 18 32 14.5C35 11 38.5 8 44.5 8C50 8 54 11.5 54 16.2C54 20.8 49.8 24 43.8 24C38.2 24 34.8 19.8 32 16"
            stroke="url(#metaLoop)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}

const illustrations = {
  motion: {
    Component: Reels3DIllustration,
    floatConfig: { y: [-3, 3], rz: [-0.6, 0.6], duration: 4.8 },
  },
  grid: {
    Component: StaticPosts3DIllustration,
    floatConfig: { y: [3, -3], rz: [0.5, -0.5], duration: 5.4 },
  },
  depth: {
    Component: Carousel3DIllustration,
    floatConfig: { y: [-3.5, 2.5], rz: [-0.4, 0.5], duration: 5.1 },
  },
  pulse: {
    Component: Stories3DIllustration,
    floatConfig: { y: [2.5, -3.5], rz: [0.6, -0.4], duration: 4.6 },
  },
  crest: {
    Component: Branding3DIllustration,
    floatConfig: { y: [-2.5, 3], rz: [-0.5, 0.5], duration: 5.6 },
  },
  horizon: {
    Component: Website3DIllustration,
    floatConfig: { y: [3, -2.5], rz: [0.4, -0.6], duration: 5.2 },
  },
  sonar: {
    Component: MetaAds3DIllustration,
    floatConfig: { y: [-3, 3.5], rz: [-0.7, 0.4], duration: 4.9 },
  },
}

export default function Craft3DIllustration({ motif, index = 0 }) {
  const entry = illustrations[motif] || illustrations.motion
  const { Component, floatConfig } = entry

  return (
    <Stage3D floatConfig={floatConfig} index={index}>
      {({ tilt, prefersReducedMotion }) => (
        <Component tilt={tilt} prefersReducedMotion={prefersReducedMotion} />
      )}
    </Stage3D>
  )
}
