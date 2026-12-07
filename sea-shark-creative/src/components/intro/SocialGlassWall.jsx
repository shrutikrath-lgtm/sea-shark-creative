import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Official Social Media Brand SVGs (Original Brand Marks & Colors):
 * Instagram, Facebook, YouTube, LinkedIn
 */
const BRAND_SVG_STRINGS = {
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <defs>
      <radialGradient id="ig" cx="28%" cy="105%" r="145%">
        <stop offset="0%" stop-color="#fdf497"/>
        <stop offset="5%" stop-color="#fdf497"/>
        <stop offset="45%" stop-color="#fd5949"/>
        <stop offset="65%" stop-color="#d6249f"/>
        <stop offset="92%" stop-color="#285AEB"/>
      </radialGradient>
    </defs>
    <rect x="6" y="6" width="116" height="116" rx="28" fill="url(#ig)"/>
    <rect x="27" y="27" width="74" height="74" rx="21" fill="none" stroke="#fff" stroke-width="7.5"/>
    <circle cx="64" cy="64" r="17.5" fill="none" stroke="#fff" stroke-width="7.5"/>
    <circle cx="85" cy="43" r="5.2" fill="#fff"/>
  </svg>`,
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <circle cx="64" cy="64" r="58" fill="#1877F2"/>
    <path d="M77.8 68.8l2.6-16.4H64.8V41.7c0-4.5 2.2-8.9 9.2-8.9h7.1V18.8s-6.5-1.1-12.7-1.1c-13 0-21.4 7.9-21.4 22.1v12.6H32.5v16.4H47v49.8c2.9.5 5.9.7 8.9.7s6-.2 8.9-.7V68.8h13z" fill="#fff"/>
  </svg>`,
  youtube: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path d="M119.5 38.2a14.6 14.6 0 0 0-10.3-10.3C100.1 25.4 64 25.4 64 25.4s-36.1 0-45.2 2.5A14.6 14.6 0 0 0 8.5 38.2C6 47.4 6 64 6 64s0 16.6 2.5 25.8a14.6 14.6 0 0 0 10.3 10.3c9.1 2.5 45.2 2.5 45.2 2.5s36.1 0 45.2-2.5a14.6 14.6 0 0 0 10.3-10.3C122 80.6 122 64 122 64s0-16.6-2.5-25.8z" fill="#FF0000"/>
    <polygon points="52,80.5 83,64 52,47.5" fill="#fff"/>
  </svg>`,
  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <rect x="6" y="6" width="116" height="116" rx="22" fill="#0A66C2"/>
    <rect x="27" y="51" width="16.5" height="51" rx="2" fill="#fff"/>
    <circle cx="35.25" cy="33.5" r="9.6" fill="#fff"/>
    <path d="M55 51h15.8v7.1h.2c2.2-4.2 7.6-8.6 15.6-8.6 16.7 0 19.8 11 19.8 25.3V102H89.9V78c0-5.7-.1-13.1-8-13.1-8 0-9.2 6.2-9.2 12.7V102H55V51z" fill="#fff"/>
  </svg>`,
}

function createBrandIconTexture(key) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4

  const svg = BRAND_SVG_STRINGS[key]
  if (svg && typeof Image !== 'undefined') {
    const img = new Image()
    img.onload = () => {
      ctx.clearRect(0, 0, 256, 256)
      ctx.drawImage(img, 12, 12, 232, 232)
      tex.needsUpdate = true
    }
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  }
  return tex
}

function createQuestionTitleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1280
  canvas.height = 360
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Subtle architectural light hairline above headline
  const bar = ctx.createLinearGradient(340, 0, 940, 0)
  bar.addColorStop(0, 'rgba(56, 189, 248, 0)')
  bar.addColorStop(0.5, 'rgba(125, 211, 252, 0.55)')
  bar.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = bar
  ctx.fillRect(340, 72, 600, 2)

  ctx.textAlign = 'center'
  ctx.shadowColor = 'rgba(56, 189, 248, 0.72)'
  ctx.shadowBlur = 24
  ctx.fillStyle = '#F7EFE2'
  ctx.font = '700 66px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('WHAT IS SOCIAL MEDIA?', canvas.width / 2, 186)

  ctx.shadowBlur = 0
  ctx.fillStyle = 'rgba(147, 197, 253, 0.78)'
  ctx.font = '600 20px Manrope, system-ui, sans-serif'
  ctx.fillText('ATTENTION · STORY · DIGITAL IMPACT', canvas.width / 2, 252)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function createGlassReflectionTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, 1024, 512)

  const grad = ctx.createLinearGradient(0, 0, 1024, 512)
  grad.addColorStop(0, 'rgba(186, 230, 253, 0.02)')
  grad.addColorStop(0.32, 'rgba(186, 230, 253, 0.14)')
  grad.addColorStop(0.42, 'rgba(255, 255, 255, 0.22)')
  grad.addColorStop(0.54, 'rgba(56, 189, 248, 0.04)')
  grad.addColorStop(0.76, 'rgba(147, 197, 253, 0.1)')
  grad.addColorStop(1, 'rgba(14, 165, 233, 0.01)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1024, 512)

  ctx.strokeStyle = 'rgba(125, 211, 252, 0.14)'
  ctx.lineWidth = 1.5
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 512)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createSpiderwebCrackTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 640
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, 640, 640)

  const cx = 320
  const cy = 320

  // Central impact flare
  const impactGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 90)
  impactGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
  impactGlow.addColorStop(0.28, 'rgba(186, 230, 253, 0.65)')
  impactGlow.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.fillStyle = impactGlow
  ctx.beginPath()
  ctx.arc(cx, cy, 90, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(240, 249, 255, 0.98)'
  ctx.shadowColor = '#38BDF8'
  ctx.shadowBlur = 14

  const rays = 30
  for (let i = 0; i < rays; i++) {
    const baseAng = (i / rays) * Math.PI * 2 + (Math.random() - 0.5) * 0.14
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    let r = 0
    ctx.lineWidth = i % 3 === 0 ? 3.2 : 1.7
    for (let step = 0; step < 7; step++) {
      r += 30 + Math.random() * 24
      const jitter = (Math.random() - 0.5) * 0.2
      ctx.lineTo(cx + Math.cos(baseAng + jitter) * r, cy + Math.sin(baseAng + jitter) * r)
    }
    ctx.stroke()
  }

  // Concentric spiderweb fracture rings
  ;[38, 86, 146, 214, 278].forEach((radius, idx) => {
    ctx.lineWidth = idx < 2 ? 2.1 : 1.3
    ctx.beginPath()
    const segs = 28
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2
      const jr = radius + (Math.random() - 0.5) * 14
      const x = cx + Math.cos(a) * jr
      const y = cy + Math.sin(a) * jr
      if (s === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  })

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Clean Sculpted 3D Question Mark Curve Geometry
 */
function createQuestionMarkGeometry() {
  const s = new THREE.Shape()
  s.moveTo(-0.22, 0.28)
  s.bezierCurveTo(-0.22, 0.52, -0.04, 0.64, 0.16, 0.64)
  s.bezierCurveTo(0.4, 0.64, 0.52, 0.48, 0.52, 0.3)
  s.bezierCurveTo(0.52, 0.12, 0.38, 0.04, 0.24, -0.04)
  s.bezierCurveTo(0.16, -0.09, 0.14, -0.15, 0.14, -0.25)
  s.lineTo(0.01, -0.25)
  s.bezierCurveTo(0.01, -0.1, 0.06, -0.01, 0.16, 0.06)
  s.bezierCurveTo(0.28, 0.14, 0.37, 0.2, 0.37, 0.31)
  s.bezierCurveTo(0.37, 0.41, 0.29, 0.5, 0.15, 0.5)
  s.bezierCurveTo(0.01, 0.5, -0.08, 0.41, -0.08, 0.28)
  s.closePath()

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 24,
  })
  geom.translate(-0.14, 0.06, -0.07)
  geom.computeVertexNormals()
  return geom
}

// Artistic multi-depth placement inside the architectural glass bays
const ICON_PLACEMENTS = [
  { key: 'instagram', pos: [-2.12, 0.94, 0.22], rot: [0.06, 0.18, -0.04], floatPhase: 0.2 },
  { key: 'facebook', pos: [2.08, 1.02, 0.3], rot: [0.05, -0.18, 0.05], floatPhase: 1.4 },
  { key: 'youtube', pos: [-2.02, -0.92, 0.28], rot: [-0.06, 0.16, 0.04], floatPhase: 2.5 },
  { key: 'linkedin', pos: [2.14, -0.88, 0.22], rot: [-0.05, -0.16, -0.04], floatPhase: 3.7 },
]

function OfficialSocialTiles({ isMobile, time }) {
  const textures = useMemo(() => {
    const map = {}
    ICON_PLACEMENTS.forEach((item) => {
      map[item.key] = createBrandIconTexture(item.key)
    })
    return map
  }, [])

  const housingMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0A1E47',
        emissive: '#071738',
        emissiveIntensity: 0.32,
        roughness: 0.08,
        metalness: 0.28,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.86,
      }),
    []
  )

  const rimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#7DD3FC',
        emissive: '#0EA5E9',
        emissiveIntensity: 0.85,
        roughness: 0.22,
        metalness: 0.65,
      }),
    []
  )

  return (
    <group scale={isMobile ? 0.6 : 1}>
      {ICON_PLACEMENTS.map((item) => {
        const hoverY = Math.sin(time * 2.1 + item.floatPhase) * 0.045
        return (
          <group
            key={item.key}
            position={[item.pos[0], item.pos[1] + hoverY, item.pos[2]]}
            rotation={item.rot}
          >
            {/* Outer illuminated metallic bezel */}
            <mesh material={rimMat} renderOrder={12}>
              <boxGeometry args={[0.78, 0.78, 0.06]} />
            </mesh>
            {/* Thick beveled crystal encasement */}
            <mesh position={[0, 0, 0.04]} material={housingMat} renderOrder={12}>
              <boxGeometry args={[0.72, 0.72, 0.12]} />
            </mesh>
            {/* Official brand logo face */}
            <mesh position={[0, 0, 0.106]} renderOrder={13}>
              <planeGeometry args={[0.58, 0.58]} />
              <meshBasicMaterial map={textures[item.key]} transparent />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

/**
 * Futuristic Multi-Panel Smoked Glass Social Media Wall + Rising Illuminated 3D Question Mark + Shatter Physics
 * Impact occurs cleanly at t = 2.62s with slow-motion bullet-time splinter scatter.
 */
export default function SocialGlassWall({ timelineRef, isMobile }) {
  const intactGroupRef = useRef()
  const questionMarkRef = useRef()
  const questionTitleRef = useRef()
  const sheenMeshRef = useRef()
  const crackMeshRef = useRef()
  const shardsMeshRef = useRef()
  const miniSplintersRef = useRef()
  const shockwaveRef = useRef()
  const flashPlaneRef = useRef()
  const burstLightRef = useRef()
  const iconTimeRef = useRef(0)

  const questionTitleTex = useMemo(() => createQuestionTitleTexture(), [])
  const reflectionTex = useMemo(() => createGlassReflectionTexture(), [])
  const crackTexture = useMemo(() => createSpiderwebCrackTexture(), [])
  const questionGeom = useMemo(() => createQuestionMarkGeometry(), [])

  const wallW = isMobile ? 3.55 : 5.75
  const wallH = isMobile ? 2.45 : 3.25
  const wingW = isMobile ? 0.65 : 1.05

  // Materials
  const matSmokedGlassMain = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#071734',
        emissive: '#091E4D',
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.68,
        roughness: 0.08,
        metalness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 1.0,
      }),
    []
  )

  const matSmokedGlassWing = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0A224E',
        emissive: '#0B245C',
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.54,
        roughness: 0.1,
        metalness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
    []
  )

  const matMetallicNavyFrame = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0B1D42',
        emissive: '#06122B',
        emissiveIntensity: 0.28,
        roughness: 0.26,
        metalness: 0.85,
      }),
    []
  )

  const matCyanRim = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#7DD3FC',
        emissive: '#0EA5E9',
        emissiveIntensity: 1.15,
        roughness: 0.18,
        metalness: 0.5,
      }),
    []
  )

  const matQuestionCore = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#F7EFE2',
        emissive: '#7DD3FC',
        emissiveIntensity: 0.72,
        roughness: 0.12,
        metalness: 0.25,
        clearcoat: 1.0,
      }),
    []
  )

  const matQuestionHalo = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.45,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  )

  const matEmbeddedCrystal = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#38BDF8',
        emissive: '#1D4ED8',
        emissiveIntensity: 0.42,
        transparent: true,
        opacity: 0.55,
        roughness: 0.06,
        metalness: 0.3,
        clearcoat: 1.0,
      }),
    []
  )

  // Shatter fragments (large shards + finer tiny splinters)
  const shardCols = isMobile ? 9 : 14
  const shardRows = isMobile ? 6 : 9
  const shardCount = shardCols * shardRows * 2

  const { shardGeom, shardMeta, dummy } = useMemo(() => {
    const triShape = new THREE.Shape()
    triShape.moveTo(0, 0.28)
    triShape.lineTo(-0.25, -0.22)
    triShape.lineTo(0.26, -0.18)
    triShape.closePath()
    const geom = new THREE.ExtrudeGeometry(triShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    })
    geom.translate(0, 0, -0.08)

    const meta = []
    const cellW = wallW / shardCols
    const cellH = wallH / shardRows

    for (let r = 0; r < shardRows; r++) {
      for (let c = 0; c < shardCols; c++) {
        for (let tri = 0; tri < 2; tri++) {
          const x = -wallW / 2 + (c + 0.5) * cellW + (tri === 0 ? -0.05 : 0.05)
          const y = -wallH / 2 + (r + 0.5) * cellH + (tri === 0 ? 0.05 : -0.05)
          const dist = Math.max(0.18, Math.hypot(x, y))
          const dirX = x / dist
          const dirY = y / dist

          const centerProximity = Math.max(0, 2.5 - dist)
          const speedZ = 2.4 + centerProximity * 2.5 + Math.random() * 1.4
          const speedRadial = 2.0 + Math.random() * 3.4

          meta.push({
            x0: x,
            y0: y,
            z0: 0.52 + (Math.random() - 0.5) * 0.16,
            vx: dirX * speedRadial + (Math.random() - 0.5) * 0.9,
            vy: dirY * speedRadial + (Math.random() - 0.5) * 0.85,
            vz: speedZ,
            rx0: (Math.random() - 0.5) * 0.4,
            ry0: (Math.random() - 0.5) * 0.4,
            rz0: tri === 0 ? 0 : Math.PI,
            vrx: (Math.random() - 0.5) * 9.0,
            vry: (Math.random() - 0.5) * 9.0,
            vrz: (Math.random() - 0.5) * 8.0,
            sx: cellW * (1.1 + Math.random() * 0.45),
            sy: cellH * (1.1 + Math.random() * 0.4),
          })
        }
      }
    }

    return { shardGeom: geom, shardMeta: meta, dummy: new THREE.Object3D() }
  }, [wallW, wallH, shardCols, shardRows])

  const shardMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#BCE6FF',
        emissive: '#0B2F70',
        emissiveIntensity: 0.42,
        transparent: true,
        opacity: 0.78,
        roughness: 0.04,
        metalness: 0.48,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        side: THREE.DoubleSide,
      }),
    []
  )

  const splinterCount = isMobile ? 80 : 165
  const splinterMeta = useMemo(() => {
    const arr = []
    for (let i = 0; i < splinterCount; i++) {
      const ang = Math.random() * Math.PI * 2
      const spd = 2.4 + Math.random() * 5.2
      arr.push({
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd * 0.85 + 0.6,
        vz: 1.8 + Math.random() * 4.5,
        rx: Math.random() * 8,
        ry: Math.random() * 8,
        rz: Math.random() * 8,
        size: 0.035 + Math.random() * 0.08,
      })
    }
    return arr
  }, [splinterCount])

  useFrame((state) => {
    const t = timelineRef?.current?.time ?? 0
    const elapsed = state.clock.getElapsedTime()
    iconTimeRef.current = elapsed
    const impactTime = 2.62

    // 1. Intact Architectural Glass Wall Entrance & Slow Tilting Framing
    if (intactGroupRef.current) {
      const enterP = THREE.MathUtils.smoothstep(t, 0.06, 0.85)
      const isShattered = t >= impactTime
      const tiltP = THREE.MathUtils.smoothstep(t, 1.0, 2.0)

      intactGroupRef.current.visible = t >= 0.02 && !isShattered
      intactGroupRef.current.position.z = THREE.MathUtils.lerp(-1.9, 0.52, enterP)
      intactGroupRef.current.position.x = THREE.MathUtils.lerp(0, isMobile ? 0.14 : 0.25, tiltP)
      intactGroupRef.current.rotation.y = THREE.MathUtils.lerp(0.08, -0.16, tiltP)
      intactGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.88, 1.0, enterP))

      // Pre-impact glass vibration stress right as fist connects
      if (t >= impactTime - 0.12 && t < impactTime) {
        intactGroupRef.current.position.x += (Math.random() - 0.5) * 0.055
        intactGroupRef.current.position.y = (Math.random() - 0.5) * 0.035
      } else {
        intactGroupRef.current.position.y = 0
      }
    }

    // 2. Smooth Moving Reflection Sheen Across Smoked Glass
    if (sheenMeshRef.current) {
      sheenMeshRef.current.position.x = Math.sin(elapsed * 0.9) * 0.45
    }

    // 3. Rising Illuminated 3D Question Mark ("?") Emergence from Lower Scene (0.12s -> 1.15s)
    if (questionMarkRef.current) {
      const qRise = THREE.MathUtils.smoothstep(t, 0.12, 1.18)
      const qHover = Math.sin(elapsed * 2.4) * 0.035
      questionMarkRef.current.visible = t >= 0.08 && t < impactTime
      questionMarkRef.current.position.y = THREE.MathUtils.lerp(-2.25, 0.62, qRise) + qHover
      questionMarkRef.current.position.z = THREE.MathUtils.lerp(-0.15, 0.34, qRise)
      questionMarkRef.current.rotation.y = THREE.MathUtils.lerp(-0.68, 0.06, qRise) + Math.sin(elapsed * 1.4) * 0.08
      const qScale = THREE.MathUtils.lerp(0.55, isMobile ? 0.82 : 1.02, qRise)
      questionMarkRef.current.scale.setScalar(qScale)
    }

    // 4. Question Headline Reveal ("WHAT IS SOCIAL MEDIA?") (0.45s -> 1.10s)
    if (questionTitleRef.current) {
      const textFadeIn = THREE.MathUtils.smoothstep(t, 0.42, 1.0)
      questionTitleRef.current.material.opacity = textFadeIn
      questionTitleRef.current.position.y = THREE.MathUtils.lerp(-0.56, -0.44, textFadeIn)
    }

    // 5. Spiderweb Crack Expansion from Exact Center Impact (2.50s -> 2.62s)
    if (crackMeshRef.current) {
      if (t >= impactTime - 0.14 && t < impactTime) {
        crackMeshRef.current.visible = true
        const cp = THREE.MathUtils.smoothstep(t, impactTime - 0.14, impactTime)
        crackMeshRef.current.scale.setScalar(0.18 + cp * 1.1)
      } else {
        crackMeshRef.current.visible = false
      }
    }

    // 6. Impact Flash & Expanding Refraction Shockwave Ring
    if (flashPlaneRef.current) {
      if (t >= impactTime - 0.01 && t < impactTime + 0.25) {
        flashPlaneRef.current.visible = true
        const age = Math.max(0, t - impactTime)
        flashPlaneRef.current.material.opacity = 0.38 * Math.exp(-age * 16)
      } else {
        flashPlaneRef.current.visible = false
      }
    }

    if (shockwaveRef.current) {
      if (t >= impactTime && t < impactTime + 0.72) {
        const age = t - impactTime
        shockwaveRef.current.visible = true
        const scale = 0.25 + age * 6.4
        shockwaveRef.current.scale.set(scale, scale, 1)
        shockwaveRef.current.material.opacity = Math.max(0, 0.58 - age * 0.85)
      } else {
        shockwaveRef.current.visible = false
      }
    }

    if (burstLightRef.current) {
      if (t >= impactTime - 0.02 && t < impactTime + 0.85) {
        const age = Math.max(0, t - impactTime)
        burstLightRef.current.intensity = 15 * Math.exp(-age * 4.8)
      } else {
        burstLightRef.current.intensity = 0
      }
    }

    // 7. Slow-Motion Into Natural Scatter Physics for Large Shards (2.62s -> 4.60s)
    if (shardsMeshRef.current) {
      if (t >= impactTime && t < impactTime + 2.0) {
        shardsMeshRef.current.visible = true
        const rawAge = t - impactTime
        // Bullet-time slow motion for first 0.38s at impact, then natural gravity scatter
        const simT = rawAge < 0.38 ? rawAge * 0.3 : 0.38 * 0.3 + (rawAge - 0.38) * 1.42
        shardMaterial.opacity = Math.max(0, 0.9 - Math.max(0, rawAge - 0.85) * 0.88)

        const offsetX = isMobile ? 0.14 : 0.25
        for (let i = 0; i < shardCount; i++) {
          const m = shardMeta[i]
          dummy.position.set(
            offsetX + m.x0 + m.vx * simT,
            m.y0 + m.vy * simT - 2.4 * simT * simT,
            m.z0 + m.vz * simT
          )
          dummy.rotation.set(m.rx0 + m.vrx * simT, m.ry0 + m.vry * simT, m.rz0 + m.vrz * simT)
          dummy.scale.set(m.sx, m.sy, 1)
          dummy.updateMatrix()
          shardsMeshRef.current.setMatrixAt(i, dummy.matrix)
        }
        shardsMeshRef.current.instanceMatrix.needsUpdate = true
      } else {
        shardsMeshRef.current.visible = false
      }
    }

    // 8. Smaller Glass Splinters Scattering Naturally (2.62s -> 4.50s)
    if (miniSplintersRef.current) {
      if (t >= impactTime && t < impactTime + 1.9) {
        miniSplintersRef.current.visible = true
        const rawAge = t - impactTime
        const simT = rawAge < 0.38 ? rawAge * 0.35 : 0.133 + (rawAge - 0.38) * 1.45
        const offsetX = isMobile ? 0.14 : 0.25
        for (let i = 0; i < splinterCount; i++) {
          const p = splinterMeta[i]
          const fade = Math.max(0.001, 1 - rawAge / 1.85)
          dummy.position.set(
            offsetX + p.vx * simT,
            p.vy * simT - 1.85 * simT * simT,
            0.52 + p.vz * simT
          )
          dummy.rotation.set(p.rx * simT, p.ry * simT, p.rz * simT)
          dummy.scale.set(p.size * fade, p.size * 1.6 * fade, p.size * 0.45 * fade)
          dummy.updateMatrix()
          miniSplintersRef.current.setMatrixAt(i, dummy.matrix)
        }
        miniSplintersRef.current.instanceMatrix.needsUpdate = true
      } else {
        miniSplintersRef.current.visible = false
      }
    }
  })

  return (
    <group>
      <group ref={intactGroupRef} visible={false} position={[0, 0, 0.52]}>
        {/* Main Central Layered Smoked Glass Bay */}
        <mesh material={matSmokedGlassMain} renderOrder={10}>
          <boxGeometry args={[wallW * 0.68, wallH, 0.18]} />
        </mesh>

        {/* Left & Right Recessed Smoked Glass Architectural Wings */}
        <mesh position={[-(wallW * 0.34 + wingW * 0.48), 0, -0.14]} material={matSmokedGlassWing} renderOrder={9}>
          <boxGeometry args={[wingW, wallH * 0.88, 0.14]} />
        </mesh>
        <mesh position={[wallW * 0.34 + wingW * 0.48, 0, -0.14]} material={matSmokedGlassWing} renderOrder={9}>
          <boxGeometry args={[wingW, wallH * 0.88, 0.14]} />
        </mesh>

        {/* Metallic Navy-Blue Architectural Structural Borders & Vertical Mullions */}
        <mesh position={[-wallW * 0.34, 0, 0.02]} material={matMetallicNavyFrame} renderOrder={11}>
          <boxGeometry args={[0.075, wallH + 0.06, 0.28]} />
        </mesh>
        <mesh position={[wallW * 0.34, 0, 0.02]} material={matMetallicNavyFrame} renderOrder={11}>
          <boxGeometry args={[0.075, wallH + 0.06, 0.28]} />
        </mesh>
        <mesh position={[0, wallH / 2 + 0.04, 0]} material={matMetallicNavyFrame} renderOrder={11}>
          <boxGeometry args={[wallW * 0.68 + 0.14, 0.08, 0.3]} />
        </mesh>
        <mesh position={[0, -wallH / 2 - 0.04, 0]} material={matMetallicNavyFrame} renderOrder={11}>
          <boxGeometry args={[wallW * 0.68 + 0.14, 0.08, 0.3]} />
        </mesh>

        {/* Subtle Illuminated Cyan Architectural Trim Edges */}
        <mesh position={[0, wallH / 2 + 0.085, 0.04]} material={matCyanRim} renderOrder={12}>
          <boxGeometry args={[wallW * 0.66, 0.022, 0.04]} />
        </mesh>
        <mesh position={[0, -wallH / 2 - 0.085, 0.04]} material={matCyanRim} renderOrder={12}>
          <boxGeometry args={[wallW * 0.66, 0.022, 0.04]} />
        </mesh>
        <mesh position={[-wallW * 0.34 - wingW * 0.96, 0, -0.14]} material={matCyanRim} renderOrder={11}>
          <boxGeometry args={[0.025, wallH * 0.88, 0.18]} />
        </mesh>
        <mesh position={[wallW * 0.34 + wingW * 0.96, 0, -0.14]} material={matCyanRim} renderOrder={11}>
          <boxGeometry args={[0.025, wallH * 0.88, 0.18]} />
        </mesh>

        {/* Specular Diagonal Glass Reflection Layer */}
        <mesh ref={sheenMeshRef} position={[0, 0, 0.115]} renderOrder={11}>
          <planeGeometry args={[wallW * 0.64, wallH * 0.94]} />
          <meshBasicMaterial
            map={reflectionTex}
            transparent
            opacity={0.75}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Floating 3D Geometric Crystal Elements Embedded Between Glass Layers */}
        <mesh position={[-1.25, 1.05, 0.02]} rotation={[0.4, 0.6, 0.25]} material={matEmbeddedCrystal} renderOrder={10}>
          <octahedronGeometry args={[0.16, 0]} />
        </mesh>
        <mesh position={[1.28, -1.02, 0.02]} rotation={[0.5, 0.3, 0.7]} material={matEmbeddedCrystal} renderOrder={10}>
          <octahedronGeometry args={[0.18, 0]} />
        </mesh>
        <mesh position={[0, 0.05, -0.02]} rotation={[0.15, -0.1, 0]} material={matCyanRim} renderOrder={10}>
          <torusGeometry args={[1.08, 0.014, 10, 48]} />
        </mesh>

        {/* Question Title Reveal ("WHAT IS SOCIAL MEDIA?") */}
        <mesh ref={questionTitleRef} position={[0, -0.44, 0.13]} renderOrder={12}>
          <planeGeometry args={[wallW * 0.66, wallH * 0.34]} />
          <meshBasicMaterial map={questionTitleTex} transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Hero 3D Illuminated Rising Question Mark ("?") */}
        <group ref={questionMarkRef} position={[0, 0.48, 0.34]} visible={false}>
          <mesh geometry={questionGeom} material={matQuestionCore} renderOrder={13} />
          <mesh geometry={questionGeom} material={matQuestionHalo} scale={1.12} renderOrder={12} />
          <mesh position={[-0.08, -0.36, 0]} material={matQuestionCore} renderOrder={13}>
            <sphereGeometry args={[0.095, 20, 20]} />
          </mesh>
          <mesh position={[-0.08, -0.36, 0]} material={matQuestionHalo} renderOrder={12}>
            <sphereGeometry args={[0.125, 16, 16]} />
          </mesh>
        </group>

        {/* Official Authentic Brand Logos (Instagram, Facebook, YouTube, LinkedIn) */}
        <OfficialSocialTiles isMobile={isMobile} time={iconTimeRef.current} />

        {/* Spiderweb Impact Cracks */}
        <mesh ref={crackMeshRef} position={[0, 0.02, 0.14]} visible={false} renderOrder={14}>
          <planeGeometry args={[3.4, 3.4]} />
          <meshBasicMaterial
            map={crackTexture}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Subtle Impact Flash & Concentric Shockwave */}
      <mesh ref={flashPlaneRef} position={[0, 0, 1.35]} visible={false}>
        <planeGeometry args={[14, 10]} />
        <meshBasicMaterial color="#BAE6FD" transparent opacity={0} depthWrite={false} />
      </mesh>

      <mesh ref={shockwaveRef} position={[isMobile ? 0.1 : 0.18, 0.02, 0.72]} visible={false}>
        <ringGeometry args={[0.44, 0.455, 56]} />
        <meshBasicMaterial
          color="#BAE6FD"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight ref={burstLightRef} position={[0.15, 0, 1.2]} color="#38BDF8" intensity={0} distance={16} />

      {/* Large Beveled Flying Glass Chunks */}
      <instancedMesh ref={shardsMeshRef} args={[shardGeom, shardMaterial, shardCount]} visible={false} />

      {/* Small Sparkling Scattered Glass Splinters */}
      <instancedMesh ref={miniSplintersRef} args={[undefined, undefined, splinterCount]} visible={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#BAE6FD"
          emissive="#1E40AF"
          emissiveIntensity={0.75}
          roughness={0.05}
          metalness={0.55}
          clearcoat={1.0}
        />
      </instancedMesh>
    </group>
  )
}
