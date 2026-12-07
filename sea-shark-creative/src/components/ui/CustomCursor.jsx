import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/**
 * Custom Aerodynamic Shark-Fin Digital Pointer for Sea Shark Creative
 * - Strictly NO circular cursor, NO outer ring, NO floating dot, NO oversized badge
 * - Ice-white, deep-navy, and electric-cyan silhouette with two internal wave details
 * - Smoothly eased mouse tracking + subtle blue water-flow trail that fades to zero at rest
 * - Subtle glow intensification on interactive hover; quick fin tilt & delicate cyan ripple on click
 * - Active ONLY on fine-pointer non-touch devices; disabled on mobile touchscreens & reduced motion
 */
export default function CustomCursor({ disabled = false, resetKey }) {
  const finWrapRef = useRef(null)
  const finInnerRef = useRef(null)
  const trailCanvasRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    setHovering(false)
  }, [resetKey])

  useEffect(() => {
    if (disabled || typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer) return

    document.body.classList.add('has-custom-cursor')

    const finWrap = finWrapRef.current
    const finInner = finInnerRef.current
    const trailCanvas = trailCanvasRef.current
    if (!finWrap || !finInner || !trailCanvas) return

    const ctx = trailCanvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      trailCanvas.width = Math.floor(width * dpr)
      trailCanvas.height = Math.floor(height * dpr)
      trailCanvas.style.width = `${width}px`
      trailCanvas.style.height = `${height}px`
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resizeCanvas()

    const xTo = gsap.quickTo(finWrap, 'x', { duration: 0.085, ease: 'power3.out' })
    const yTo = gsap.quickTo(finWrap, 'y', { duration: 0.085, ease: 'power3.out' })

    const trailPoints = []
    const ripples = []
    let lastMoveTime = 0
    let hoveredEl = null
    let rafId = 0

    const onMove = (e) => {
      setVisible(true)
      const cx = e.clientX
      const cy = e.clientY
      xTo(cx)
      yTo(cy)

      lastMoveTime = performance.now()
      // Anchor water-flow trail subtly behind the trailing edge of the shark fin
      trailPoints.push({ x: cx + 10, y: cy + 12, life: 1.0 })
      if (trailPoints.length > 18) trailPoints.shift()

      const interactive = e.target.closest('a, button, [role="button"], [data-cursor]')
      hoveredEl = interactive
      setHovering(Boolean(interactive))
    }

    const onLeave = () => {
      setVisible(false)
      setHovering(false)
      trailPoints.length = 0
    }

    const onDown = (e) => {
      // Quick subtle fin tilt reaction on click
      gsap.fromTo(
        finInner,
        { rotate: -10, scale: 0.9 },
        { rotate: 0, scale: hovering ? 1.07 : 1, duration: 0.28, ease: 'power3.out' }
      )
      // Delicate compact cyan water-ripple at pointer tip (no large circle or particle explosion)
      ripples.push({ x: e.clientX, y: e.clientY, r: 3, maxR: 22, alpha: 0.8 })
    }

    const onUp = () => {
      requestAnimationFrame(() => {
        if (hoveredEl && !hoveredEl.isConnected) {
          hoveredEl = null
          setHovering(false)
        }
      })
    }

    const renderEffects = (now) => {
      if (ctx) {
        ctx.clearRect(0, 0, width, height)

        // 1. Subtle blue water-flow trail that fades naturally and disappears completely when stationary
        const timeSinceMove = now - lastMoveTime
        const decay = timeSinceMove > 60 ? 0.08 : 0.045

        for (let i = trailPoints.length - 1; i >= 0; i--) {
          trailPoints[i].life -= decay
          if (trailPoints[i].life <= 0) {
            trailPoints.splice(i, 1)
          }
        }

        if (trailPoints.length > 1) {
          for (let i = 1; i < trailPoints.length; i++) {
            const p0 = trailPoints[i - 1]
            const p1 = trailPoints[i]
            const progress = i / trailPoints.length
            const alpha = Math.min(p0.life, p1.life) * progress * 0.42
            if (alpha <= 0.01) continue

            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1.2 + progress * 2.2
            ctx.lineCap = 'round'
            ctx.beginPath()
            ctx.moveTo(p0.x, p0.y)
            ctx.lineTo(p1.x, p1.y)
            ctx.stroke()
          }
        }

        // 2. Quick subtle cyan water-ripple on click
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i]
          rp.r += 1.4
          rp.alpha *= 0.88
          if (rp.r >= rp.maxR || rp.alpha <= 0.03) {
            ripples.splice(i, 1)
            continue
          }
          ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha.toFixed(3)})`
          ctx.lineWidth = 1.25
          ctx.beginPath()
          ctx.ellipse(rp.x + 2, rp.y + 2, rp.r, rp.r * 0.72, -0.35, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      rafId = requestAnimationFrame(renderEffects)
    }

    rafId = requestAnimationFrame(renderEffects)

    window.addEventListener('resize', resizeCanvas, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [disabled])

  if (disabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[130] hidden md:block" aria-hidden="true">
      {/* Subtle Blue Water-Flow Trail & Quick Click Ripple Canvas */}
      <canvas ref={trailCanvasRef} className="pointer-events-none fixed inset-0 h-full w-full" />

      {/* Sleek Aerodynamic Shark-Fin Pointer (Ice White, Deep Navy, Electric Cyan + Twin Wave Lines) */}
      <div
        ref={finWrapRef}
        className={`fixed left-0 top-0 -translate-x-[3px] -translate-y-[2px] transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          ref={finInnerRef}
          style={{
            filter: hovering
              ? 'drop-shadow(0 0 11px rgba(56, 189, 248, 0.85)) drop-shadow(0 3px 8px rgba(4, 11, 26, 0.7))'
              : 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.45)) drop-shadow(0 2px 6px rgba(4, 11, 26, 0.6))',
            transform: hovering ? 'scale(1.08)' : 'scale(1)',
            transition: 'filter 180ms ease, transform 180ms ease',
          }}
        >
          <svg
            viewBox="0 0 28 28"
            width="24"
            height="24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="sharkFinBody" x1="3" y1="2" x2="24" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F4FAFF" />
                <stop offset="28%" stopColor="#38BDF8" />
                <stop offset="68%" stopColor="#0B2D70" />
                <stop offset="100%" stopColor="#061433" />
              </linearGradient>
              <linearGradient id="sharkFinEdge" x1="3" y1="2" x2="23" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0EA5E9" />
              </linearGradient>
              <linearGradient id="finWaveAccent" x1="8" y1="12" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F4FAFF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>

            {/* Sleek Aerodynamic Shark-Fin Silhouette */}
            <path
              d="M3.2 2.4C11.8 4.4 18.8 10.2 23.6 20.6C17.6 18.8 12.6 19.6 8.2 24.4C7.2 16.4 5.6 9.4 3.2 2.4Z"
              fill="url(#sharkFinBody)"
              stroke="url(#sharkFinEdge)"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />

            {/* Crisp Ice-White Leading Edge Highlight */}
            <path
              d="M4.3 3.6C9.8 5.4 15.2 9.4 19.6 16.4"
              stroke="#F4FAFF"
              strokeOpacity="0.82"
              strokeWidth="0.9"
              strokeLinecap="round"
            />

            {/* Two Elegant Wave Details inside the fin connecting to Sea Shark Creative identity */}
            <path
              d="M8.6 14.2C11.4 12.9 14.4 13.7 17.5 16.1"
              stroke="url(#finWaveAccent)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M9.4 18.2C12.2 16.8 15.1 17.1 18.4 18.7"
              stroke="#38BDF8"
              strokeOpacity="0.95"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
