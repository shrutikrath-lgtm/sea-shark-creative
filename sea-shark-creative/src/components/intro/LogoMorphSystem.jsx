import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Samples the exact Shark Emblem region from /logo.png (upper 69% of 1774x887)
 * and morphs particles cleanly from the centered mascot into the official brand mark (5.58s -> 6.18s).
 */
export default function LogoMorphSystem({ timelineRef, isMobile }) {
  const pointsRef = useRef()
  const [targets, setTargets] = useState(null)

  const count = isMobile ? 700 : 1250

  useEffect(() => {
    if (typeof Image === 'undefined') return
    let mounted = true
    const img = new Image()
    img.onload = () => {
      const w = 220
      const h = 110
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, w, h)
      const data = ctx.getImageData(0, 0, w, h).data

      const bandMaxY = Math.floor(h * 0.69)
      const candidates = []
      for (let y = 0; y < bandMaxY; y++) {
        for (let x = 0; x < w; x++) {
          const alpha = data[(y * w + x) * 4 + 3]
          if (alpha > 110) {
            const nx = (x / w - 0.5) * (isMobile ? 2.35 : 2.7)
            const ny = (0.5 - y / h) * (isMobile ? 1.18 : 1.35)
            candidates.push([nx, ny])
          }
        }
      }

      if (!mounted || candidates.length === 0) return

      const pts = []
      for (let i = 0; i < count; i++) {
        const pick = candidates[Math.floor((i / count) * candidates.length)] || candidates[0]
        const angle = Math.random() * Math.PI * 2
        const rad = 0.25 + Math.random() * 1.25
        pts.push({
          sx: Math.cos(angle) * rad * 0.88,
          sy: Math.sin(angle) * rad * 0.9 + 0.15,
          sz: (Math.random() - 0.5) * 0.85,
          tx: pick[0],
          ty: pick[1],
          tz: 0.1,
          arc: (Math.random() - 0.5) * 1.3,
        })
      }
      setTargets(pts)
    }
    img.src = '/logo.png'
    return () => {
      mounted = false
    }
  }, [count, isMobile])

  const { geometry, material } = useMemo(() => {
    const geom = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const mat = new THREE.PointsMaterial({
      size: isMobile ? 0.064 : 0.072,
      color: new THREE.Color('#2563EB'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })

    return { geometry: geom, material: mat }
  }, [count, isMobile])

  useFrame(() => {
    const t = timelineRef?.current?.time ?? 0
    const pts = pointsRef.current
    if (!pts || !targets) return

    if (t < 5.55 || t > 6.26) {
      pts.visible = false
      return
    }
    pts.visible = true

    const morphP = THREE.MathUtils.smoothstep(t, 5.58, 6.08)
    const ease = 1 - Math.pow(1 - morphP, 3)

    const cElectric = new THREE.Color('#38BDF8')
    const cNavy = new THREE.Color('#0B2D70')
    material.color.lerpColors(cElectric, cNavy, THREE.MathUtils.smoothstep(t, 5.74, 6.08))

    const fadeIn = THREE.MathUtils.smoothstep(t, 5.55, 5.72)
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 6.04, 6.24)
    material.opacity = fadeIn * fadeOut * 0.94

    const posAttr = geometry.attributes.position
    for (let i = 0; i < count; i++) {
      const p = targets[i]
      const curve = Math.sin(ease * Math.PI) * p.arc
      const x = THREE.MathUtils.lerp(p.sx, p.tx, ease) + curve * 0.34
      const y = THREE.MathUtils.lerp(p.sy, p.ty, ease) + Math.abs(curve) * 0.2
      const z = THREE.MathUtils.lerp(p.sz, p.tz, ease) + curve * 0.36
      posAttr.setXYZ(i, x, y, z)
    }
    posAttr.needsUpdate = true
  })

  return <points ref={pointsRef} geometry={geometry} material={material} visible={false} />
}
