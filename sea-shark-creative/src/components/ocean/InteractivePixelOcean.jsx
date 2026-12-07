import { useEffect, useRef } from 'react'

/**
 * Persistent Interactive Digital Pixel Ocean Background (Parts 2, 3 & 4)
 * - Refined small square pixel grid (NOT chunky blocks) with subtle depth & brightness variation
 * - Subtle underwater light rays, ocean wave currents, floating motes & 2 distant swimming shark silhouettes
 * - Real-time cursor pressure/indentation + soft water ripples + click circular wave & pixel burst (fine pointer only)
 * - Strictly pointer-events-none behind UI content so links, buttons, and text contrast remain untouched.
 */
export default function InteractivePixelOcean({ enabled = true, isMobile = false, prefersReducedMotion = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isFinePointer =
      !isMobile &&
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75)

    const cellStep = isMobile ? 28 : 22
    let cols = Math.ceil(width / cellStep) + 1
    let rows = Math.ceil(height / cellStep) + 1

    // Per-cell spring deformation state (pressure indentation & velocity)
    let cells = []
    const initGrid = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / cellStep) + 1
      rows = Math.ceil(height / cellStep) + 1
      cells = new Array(cols * rows)
      for (let i = 0; i < cols * rows; i++) {
        cells[i] = {
          press: 0,
          vel: 0,
          seed: Math.random() * Math.PI * 2,
          tone: Math.random(),
        }
      }
    }
    initGrid()

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false }
    const clickWaves = []
    const clickSparks = []

    // Ambient floating underwater particles
    const moteCount = isMobile ? 14 : 32
    const motes = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.15 + Math.random() * 0.25,
      vx: (Math.random() - 0.5) * 0.2,
      size: 1.5 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
    }))

    // Distant slow-gliding shark silhouettes
    const sharks = [
      { x: -160, y: height * 0.34, speed: 0.42, scale: 0.9, dir: 1 },
      { x: width + 180, y: height * 0.72, speed: 0.31, scale: 0.68, dir: -1 },
    ]

    const onPointerMove = (e) => {
      if (!isFinePointer) return
      pointer.vx = e.clientX - pointer.x
      pointer.vy = e.clientY - pointer.y
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onPointerDown = (e) => {
      if (!isFinePointer || prefersReducedMotion) return
      clickWaves.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.75 })
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2 + Math.random() * 0.3
        const spd = 1.4 + Math.random() * 2.4
        clickSparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          size: 2.5 + Math.random() * 2,
        })
      }
    }

    const onResize = () => initGrid()

    window.addEventListener('resize', onResize, { passive: true })
    if (isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('mouseleave', onPointerLeave)
      window.addEventListener('pointerdown', onPointerDown, { passive: true })
    }

    let rafId = 0
    let startTime = performance.now()

    const drawSharkSilhouette = (x, y, scale, dir, t) => {
      ctx.save()
      ctx.translate(x, y + Math.sin(t * 0.9) * 8)
      ctx.scale(dir * scale, scale)
      ctx.fillStyle = 'rgba(20, 68, 158, 0.11)'
      ctx.beginPath()
      ctx.moveTo(85, 0)
      ctx.quadraticCurveTo(45, -18, 6, -15)
      ctx.quadraticCurveTo(-8, -42, -24, -44) // dorsal fin
      ctx.quadraticCurveTo(-18, -20, -28, -12)
      ctx.quadraticCurveTo(-68, -6, -98, -28) // upper caudal lobe
      ctx.quadraticCurveTo(-82, 0, -96, 18) // lower caudal lobe
      ctx.quadraticCurveTo(-62, 6, -24, 11)
      ctx.quadraticCurveTo(10, 16, 48, 9)
      ctx.quadraticCurveTo(72, 6, 85, 0)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const renderFrame = (now) => {
      const t = (now - startTime) * 0.001
      ctx.clearRect(0, 0, width, height)

      // 1. Subtle Underwater Light Rays
      ctx.save()
      const rayGrad = ctx.createLinearGradient(width * 0.25, 0, width * 0.5, height * 0.8)
      rayGrad.addColorStop(0, 'rgba(56, 189, 248, 0.055)')
      rayGrad.addColorStop(0.6, 'rgba(20, 68, 158, 0.02)')
      rayGrad.addColorStop(1, 'rgba(4, 11, 26, 0)')
      ctx.fillStyle = rayGrad
      ctx.beginPath()
      ctx.moveTo(width * 0.12, 0)
      ctx.lineTo(width * 0.42, 0)
      ctx.lineTo(width * 0.72, height * 0.85)
      ctx.lineTo(width * 0.28, height * 0.85)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // 2. Distant Swimming Shark Silhouettes
      if (!prefersReducedMotion) {
        sharks.forEach((s) => {
          s.x += s.speed * s.dir
          if (s.dir === 1 && s.x > width + 220) s.x = -220
          if (s.dir === -1 && s.x < -220) s.x = width + 220
          drawSharkSilhouette(s.x, s.y, s.scale, s.dir, t)
        })
      }

      // 3. Refined Square Pixel Grid with Cursor Pressure Indentation
      const pressureRadius = 115
      const boxBase = cellStep - 4

      for (let r = 0; r < rows; r++) {
        const cy = r * cellStep + cellStep * 0.5
        for (let c = 0; c < cols; c++) {
          const cx = c * cellStep + cellStep * 0.5
          const idx = r * cols + c
          const cell = cells[idx]

          let targetPress = 0
          if (isFinePointer && pointer.active && !prefersReducedMotion) {
            const dx = cx - pointer.x
            const dy = cy - pointer.y
            const distSq = dx * dx + dy * dy
            if (distSq < pressureRadius * pressureRadius) {
              const dist = Math.sqrt(distSq)
              const falloff = 1 - dist / pressureRadius
              // Smooth local pressure well + subtle outer ripple
              const ripple = Math.sin(dist * 0.09 - t * 6.5) * 0.18
              targetPress = falloff * falloff * (1.0 - ripple)
            }
          }

          // Check click waves
          for (let w = 0; w < clickWaves.length; w++) {
            const cw = clickWaves[w]
            const dx = cx - cw.x
            const dy = cy - cw.y
            const d = Math.sqrt(dx * dx + dy * dy)
            const band = Math.exp(-Math.pow((d - cw.r) / 26, 2))
            targetPress += band * cw.alpha * 0.75
          }

          // Smooth spring return
          const force = (targetPress - cell.press) * 0.16
          cell.vel = (cell.vel + force) * 0.74
          cell.press += cell.vel

          const wave = prefersReducedMotion
            ? 0
            : Math.sin(c * 0.28 + r * 0.22 - t * 1.15 + cell.seed * 0.1) * 0.5 + 0.5

          const p = Math.min(1.15, Math.max(-0.2, cell.press))
          const size = Math.max(4, boxBase * (1 - p * 0.34))
          const offsetY = p * 4.5
          const half = size * 0.5

          const baseAlpha = 0.032 + cell.tone * 0.025 + wave * 0.022
          const highlightAlpha = Math.max(0, p) * 0.22

          ctx.fillStyle =
            p > 0.08
              ? `rgba(56, 189, 248, ${(baseAlpha + highlightAlpha).toFixed(3)})`
              : `rgba(30, 84, 183, ${baseAlpha.toFixed(3)})`

          ctx.fillRect(cx - half, cy - half + offsetY, size, size)
        }
      }

      // 4. Click Circular Waves & Tiny Cyan Pixel Sparks
      for (let w = clickWaves.length - 1; w >= 0; w--) {
        const cw = clickWaves[w]
        cw.r += 5.2
        cw.alpha *= 0.94
        ctx.strokeStyle = `rgba(56, 189, 248, ${(cw.alpha * 0.55).toFixed(3)})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(cw.x, cw.y, cw.r, 0, Math.PI * 2)
        ctx.stroke()
        if (cw.alpha < 0.02) clickWaves.splice(w, 1)
      }

      for (let s = clickSparks.length - 1; s >= 0; s--) {
        const sp = clickSparks[s]
        sp.x += sp.vx
        sp.y += sp.vy
        sp.vx *= 0.94
        sp.vy *= 0.94
        sp.life -= 0.032
        if (sp.life <= 0) {
          clickSparks.splice(s, 1)
          continue
        }
        ctx.fillStyle = `rgba(125, 211, 252, ${sp.life.toFixed(2)})`
        ctx.fillRect(sp.x - sp.size * 0.5, sp.y - sp.size * 0.5, sp.size, sp.size)
      }

      // 5. Floating Abyssal Motes
      if (!prefersReducedMotion) {
        for (let m = 0; m < motes.length; m++) {
          const mt = motes[m]
          mt.y -= mt.vy
          mt.x += mt.vx + Math.sin(t + mt.phase) * 0.15
          if (mt.y < -10) {
            mt.y = height + 10
            mt.x = Math.random() * width
          }
          const alpha = 0.22 + 0.18 * Math.sin(t * 1.6 + mt.phase)
          ctx.fillStyle = `rgba(245, 232, 214, ${alpha.toFixed(2)})`
          ctx.fillRect(mt.x, mt.y, mt.size, mt.size)
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [enabled, isMobile, prefersReducedMotion])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  )
}
