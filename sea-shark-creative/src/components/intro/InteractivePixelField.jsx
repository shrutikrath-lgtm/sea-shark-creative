import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Subtle 3D Dimensional Square-Tile Pixel Matrix & Underwater Micro-Particles
 * - Deep midnight navy architectural square tiles (never chunky blocks or a flat checkerboard)
 * - Soft specular bevel highlights + subtle cursor wave indentation + impact shockwave pulse
 * - Delicate drifting underwater dust particles for cinematic depth
 */
export default function InteractivePixelField({
  pointerRef,
  timelineRef,
  isMobile,
}) {
  const tileMeshRef = useRef()
  const particleRef = useRef()
  const { viewport } = useThree()

  const cols = isMobile ? 22 : 42
  const rows = isMobile ? 34 : 24
  const total = cols * rows
  const particleCount = isMobile ? 55 : 110

  const { tileData, dummy, tileColors } = useMemo(() => {
    const data = []
    const d = new THREE.Object3D()
    const colArray = new Float32Array(total * 3)

    const spacing = isMobile ? 0.36 : 0.34
    const tileSize = isMobile ? 0.275 : 0.26
    const offsetX = ((cols - 1) * spacing) / 2
    const offsetY = ((rows - 1) * spacing) / 2

    const cDeep = new THREE.Color('#040B1B')
    const cNavy = new THREE.Color('#06142E')
    const cRoyal = new THREE.Color('#09204A')
    const cGlint = new THREE.Color('#103575')
    const tempCol = new THREE.Color()

    let idx = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing - offsetX
        const y = r * spacing - offsetY

        // Deterministic organic relief so tiles read as sleek 3D square tablets rather than chaos
        const waveRelief = Math.sin(c * 0.42 + r * 0.35) * 0.12 + Math.cos(c * 0.2 - r * 0.5) * 0.08
        const baseZ = -4.25 + waveRelief - Math.random() * 0.14
        const tileDepth = 0.22 + Math.random() * 0.16
        const phase = Math.random() * Math.PI * 2

        data.push({
          x,
          y,
          baseZ,
          currZ: baseZ,
          tileSize,
          tileDepth,
          currStretch: 1,
          phase,
        })

        const distRatio = Math.min(1, Math.hypot(x / (offsetX || 1), y / (offsetY || 1)))
        const rnd = Math.random()
        if (rnd > 0.93 && distRatio < 0.85) tempCol.copy(cGlint)
        else if (rnd > 0.68) tempCol.copy(cRoyal)
        else if (rnd > 0.32) tempCol.copy(cNavy)
        else tempCol.copy(cDeep)

        colArray[idx * 3] = tempCol.r
        colArray[idx * 3 + 1] = tempCol.g
        colArray[idx * 3 + 2] = tempCol.b
        idx++
      }
    }

    return { tileData: data, dummy: d, tileColors: colArray }
  }, [cols, rows, total, isMobile])

  const tileGeometry = useMemo(() => {
    const geom = new THREE.BoxGeometry(1, 1, 1)
    geom.setAttribute('color', new THREE.InstancedBufferAttribute(tileColors, 3))
    return geom
  }, [tileColors])

  const tileMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.32,
        metalness: 0.72,
        clearcoat: 0.45,
        clearcoatRoughness: 0.28,
        emissive: new THREE.Color('#061942'),
        emissiveIntensity: 0.28,
      }),
    []
  )

  const { particleGeo, particleSeeds } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const seeds = []
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * (isMobile ? 7.5 : 13.5)
      const y = (Math.random() - 0.5) * (isMobile ? 9.5 : 7.5)
      const z = -3.4 + Math.random() * 4.4
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      seeds.push({
        x,
        y,
        z,
        speed: 0.08 + Math.random() * 0.14,
        drift: 0.2 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      })
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { particleGeo: geo, particleSeeds: seeds }
  }, [particleCount, isMobile])

  const particleMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color('#7DD3FC'),
        size: isMobile ? 0.045 : 0.04,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [isMobile]
  )

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime()
    const introTime = timelineRef?.current?.time ?? 0
    const impactTime = 2.62
    const impactAge = introTime >= impactTime ? introTime - impactTime : -1
    const damp = Math.min(1, delta * 9.0)

    const mesh = tileMeshRef.current
    if (mesh) {
      const px = (pointerRef?.current?.x ?? 0) * (viewport.width * 0.6)
      const py = (pointerRef?.current?.y ?? 0) * (viewport.height * 0.6)
      const pointerActive = pointerRef?.current?.active ?? false

      for (let i = 0; i < total; i++) {
        const p = tileData[i]
        const ambientWave = Math.sin(elapsed * 1.15 + p.x * 0.65 + p.y * 0.5 + p.phase * 0.18) * 0.045

        let targetZ = p.baseZ + ambientWave
        let targetStretch = 1

        if (pointerActive) {
          const dx = p.x - px
          const dy = p.y - py
          const dist = Math.hypot(dx, dy)
          const radius = isMobile ? 2.1 : 2.6
          if (dist < radius) {
            const falloff = 1 - dist / radius
            const smooth = falloff * falloff * (3 - 2 * falloff)
            const ripple = Math.cos(dist * 3.0 - elapsed * 4.5) * 0.14
            targetZ -= smooth * (0.48 - ripple)
            targetStretch = 1 + smooth * 0.9
          }
        }

        if (impactAge >= 0 && impactAge < 1.8) {
          const distFromCenter = Math.hypot(p.x, p.y)
          const shockRadius = impactAge * 7.8
          const band = Math.exp(-Math.pow((distFromCenter - shockRadius) / 0.85, 2))
          targetZ += band * 0.55 * Math.max(0, 1 - impactAge * 0.52)
          targetStretch += band * 1.15
        }

        p.currZ = THREE.MathUtils.lerp(p.currZ, targetZ, damp)
        p.currStretch = THREE.MathUtils.lerp(p.currStretch, targetStretch, damp)

        dummy.position.set(p.x, p.y, p.currZ)
        dummy.scale.set(p.tileSize, p.tileSize, p.tileDepth * p.currStretch)
        dummy.rotation.set(
          Math.sin(elapsed * 0.45 + p.phase) * 0.015,
          Math.cos(elapsed * 0.4 + p.phase) * 0.015,
          0
        )
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      }

      mesh.instanceMatrix.needsUpdate = true
      const openGlow = THREE.MathUtils.smoothstep(introTime, 0.05, 0.85)
      tileMaterial.emissiveIntensity = 0.14 + openGlow * 0.24
    }

    const pts = particleRef.current
    if (pts) {
      const posAttr = particleGeo.attributes.position
      for (let i = 0; i < particleCount; i++) {
        const s = particleSeeds[i]
        const spanY = isMobile ? 9.5 : 7.5
        const y = ((s.y + elapsed * s.speed + spanY / 2) % spanY) - spanY / 2
        const x = s.x + Math.sin(elapsed * s.drift + s.phase) * 0.18
        posAttr.setXYZ(i, x, y, s.z)
      }
      posAttr.needsUpdate = true

      // Gently dim ambient motes during final ivory logo reveal
      const outroFade = 1 - THREE.MathUtils.smoothstep(introTime, 5.55, 6.0)
      particleMaterial.opacity = 0.34 * outroFade
    }
  })

  return (
    <group>
      <instancedMesh ref={tileMeshRef} args={[tileGeometry, tileMaterial, total]} />
      <points ref={particleRef} geometry={particleGeo} material={particleMaterial} />
    </group>
  )
}
