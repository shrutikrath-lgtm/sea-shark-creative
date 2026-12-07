import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Full-Body Sea Shark Creative Hero Mascot (`/intro/shark-mascot.png`) + 3D Articulated Punch Limb
 * Preserves the exact supplied 3D mascot reference (face, sunglasses, grin, dorsal fin, hoodie,
 * smartwatch, cargo joggers, sneakers, and tail) without altering its design.
 *
 * Choreography:
 * - 0.90s -> 1.85s: Appears behind smoked glass wall from upper-rear moving forward (strictly z <= -0.58 behind wall)
 * - 1.85s -> 2.15s: Faces & inspects the social media glass wall
 * - 2.15s -> 2.38s: Braces legs, coils torso, pulls right punching arm cleanly back
 * - 2.38s -> 2.62s: Slow-motion straight punch extending fist directly to center impact (z = +0.46)
 * - 2.62s -> 3.20s: Bursts through shattering glass fragments into foreground confident mascot pose
 * - 3.20s -> 5.55s: Full-body confident mascot stance beside/in front of headline for >= 2.35s readability
 * - 5.55s -> 5.95s: Glides smoothly to center to morph into official Sea Shark Creative emblem
 */
export default function MuscularSharkMascot({ timelineRef, pointerRef, isMobile }) {
  const rootRef = useRef()
  const spriteGroupRef = useRef()
  const punchArmRef = useRef()
  const fistRef = useRef()
  const haloRef = useRef()
  const shadowRef = useRef()
  const trailRef = useRef()
  const impactGlowRef = useRef()
  const [mascotTexture, setMascotTexture] = useState(null)

  useEffect(() => {
    let active = true
    const loader = new THREE.TextureLoader()
    loader.load('/intro/shark-mascot.png', (tex) => {
      if (!active) {
        tex.dispose()
        return
      }
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 8
      setMascotTexture(tex)
    })
    return () => {
      active = false
    }
  }, [])

  // Soft studio rim & sneaker ground shadow textures
  const { rimTex, groundShadowTex } = useMemo(() => {
    const c1 = document.createElement('canvas')
    c1.width = 256
    c1.height = 384
    const ctx1 = c1.getContext('2d')
    const g1 = ctx1.createRadialGradient(128, 180, 14, 128, 185, 145)
    g1.addColorStop(0, 'rgba(56, 189, 248, 0.34)')
    g1.addColorStop(0.5, 'rgba(29, 78, 216, 0.16)')
    g1.addColorStop(1, 'rgba(4, 10, 24, 0)')
    ctx1.fillStyle = g1
    ctx1.fillRect(0, 0, 256, 384)
    const t1 = new THREE.CanvasTexture(c1)

    const c2 = document.createElement('canvas')
    c2.width = 256
    c2.height = 128
    const ctx2 = c2.getContext('2d')
    const g2 = ctx2.createRadialGradient(128, 64, 10, 128, 64, 118)
    g2.addColorStop(0, 'rgba(2, 6, 18, 0.85)')
    g2.addColorStop(0.55, 'rgba(4, 12, 32, 0.45)')
    g2.addColorStop(1, 'rgba(4, 12, 32, 0)')
    ctx2.fillStyle = g2
    ctx2.fillRect(0, 0, 256, 128)
    const t2 = new THREE.CanvasTexture(c2)

    return { rimTex: t1, groundShadowTex: t2 }
  }, [])

  // Materials for articulated punching forearm/sleeve/fist matched to mascot palette
  const { matHoodieNavy, matSkinBlue, matSkinBelly, matWristWatch, matStripe } = useMemo(
    () => ({
      matHoodieNavy: new THREE.MeshStandardMaterial({
        color: '#0D2558',
        emissive: '#051029',
        emissiveIntensity: 0.35,
        roughness: 0.78,
        metalness: 0.08,
      }),
      matSkinBlue: new THREE.MeshPhysicalMaterial({
        color: '#1E61AC',
        emissive: '#071B3D',
        emissiveIntensity: 0.32,
        roughness: 0.34,
        metalness: 0.1,
        clearcoat: 0.42,
      }),
      matSkinBelly: new THREE.MeshPhysicalMaterial({
        color: '#D5E4F5',
        roughness: 0.42,
        metalness: 0.04,
      }),
      matWristWatch: new THREE.MeshPhysicalMaterial({
        color: '#0A0F1A',
        roughness: 0.15,
        metalness: 0.65,
        clearcoat: 1.0,
      }),
      matStripe: new THREE.MeshStandardMaterial({
        color: '#94A3B8',
        roughness: 0.45,
        metalness: 0.3,
      }),
    }),
    []
  )

  const trailCount = isMobile ? 22 : 36
  const trailDummy = useMemo(() => new THREE.Object3D(), [])
  const trailSeeds = useMemo(
    () =>
      Array.from({ length: trailCount }, () => ({
        ox: (Math.random() - 0.5) * 1.4,
        oy: (Math.random() - 0.5) * 2.2,
        oz: -0.35 - Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        size: 0.025 + Math.random() * 0.045,
      })),
    [trailCount]
  )

  useFrame((state) => {
    const t = timelineRef?.current?.time ?? 0
    const elapsed = state.clock.getElapsedTime()
    const root = rootRef.current
    if (!root || !mascotTexture) return

    root.visible = t >= 0.88 && t < 5.98
    if (!root.visible) return

    const px = pointerRef?.current?.x ?? 0
    const py = pointerRef?.current?.y ?? 0

    // Mascot plane is scaled cleanly so full body (682x1024 -> 2:3 aspect ratio) fits head-to-sneakers
    const fullHeight = isMobile ? 2.45 : 3.72
    const aspect = 682 / 1024
    const baseWidth = fullHeight * aspect

    let posX = 0
    let posY = 0
    let posZ = -2.0
    let rotY = 0
    let rotZ = 0
    let rotX = 0
    let scaleMult = 1
    let spriteOpacity = 1

    // Punching arm interpolation (only visible during coil + strike + quick retraction 2.08s..2.98s)
    let showPunchArm = false
    let armRotY = 0
    let armRotX = 0
    let armPosZ = 0.08
    let armScaleZ = 1

    if (t < 1.85) {
      // Scene 02: Enters behind smoked glass wall from upper-rear toward center-back
      const p = THREE.MathUtils.smoothstep(t, 0.88, 1.85)
      posX = THREE.MathUtils.lerp(isMobile ? -0.35 : -0.55, 0.05, p)
      posY = THREE.MathUtils.lerp(1.45, -0.1, p) + Math.sin(p * Math.PI * 2) * 0.06
      // Strictly behind wall (wall is centered at z=0.52 with wing thickness down to ~0.31)
      posZ = THREE.MathUtils.lerp(-2.55, -0.78, p)
      rotY = THREE.MathUtils.lerp(-0.22, 0.04, p)
      rotX = THREE.MathUtils.lerp(0.16, 0.0, p)
      spriteOpacity = THREE.MathUtils.smoothstep(t, 0.88, 1.25)
    } else if (t < 2.12) {
      // Scene 03A: Looks steadily at the social media wall before striking
      const p = THREE.MathUtils.smoothstep(t, 1.85, 2.12)
      posX = 0.05
      posY = -0.1 - Math.sin(p * Math.PI) * 0.03
      posZ = -0.78
      rotY = THREE.MathUtils.lerp(0.04, -0.1, p)
      rotZ = -0.025 * p
    } else if (t < 2.38) {
      // Scene 03B: Coils body & pulls right punching arm strongly back
      const p = THREE.MathUtils.smoothstep(t, 2.12, 2.38)
      posX = THREE.MathUtils.lerp(0.05, -0.06, p)
      posY = THREE.MathUtils.lerp(-0.1, -0.22, p)
      posZ = THREE.MathUtils.lerp(-0.78, -0.92, p)
      rotY = THREE.MathUtils.lerp(-0.1, -0.34, p)
      rotZ = THREE.MathUtils.lerp(-0.025, 0.05, p)
      scaleMult = THREE.MathUtils.lerp(1.0, 0.96, p)

      showPunchArm = true
      armPosZ = THREE.MathUtils.lerp(0.05, -0.35, p)
      armRotY = THREE.MathUtils.lerp(0.25, -0.78, p)
      armRotX = THREE.MathUtils.lerp(0.2, 0.08, p)
      armScaleZ = 0.92
    } else if (t < 2.66) {
      // Scene 03C: Slow-motion thunderous forward punch making physical center impact at t = 2.62s
      const rawP = (t - 2.38) / 0.24
      const p = Math.min(1, Math.pow(Math.max(0, rawP), 0.72))
      posX = THREE.MathUtils.lerp(-0.06, 0.08, p)
      posY = THREE.MathUtils.lerp(-0.22, -0.06, p)
      posZ = THREE.MathUtils.lerp(-0.92, -0.38, p)
      rotY = THREE.MathUtils.lerp(-0.34, 0.16, p)
      rotZ = THREE.MathUtils.lerp(0.05, -0.045, p)
      rotX = THREE.MathUtils.lerp(0.0, 0.08, p)

      showPunchArm = true
      // Fist reaches z = -0.38 + 0.86 = +0.48 right against center of smoked glass!
      armPosZ = THREE.MathUtils.lerp(-0.35, 0.42, p)
      armRotY = THREE.MathUtils.lerp(-0.78, 0.04, p)
      armRotX = 0.02
      armScaleZ = THREE.MathUtils.lerp(0.92, 1.32, p)
    } else if (t < 3.22) {
      // Scene 04: Steps confidently forward through exploding glass into foreground hero spot
      const passP = THREE.MathUtils.smoothstep(t, 2.66, 3.22)
      posX = THREE.MathUtils.lerp(0.08, isMobile ? 0.0 : -1.42, passP)
      posY = THREE.MathUtils.lerp(-0.06, isMobile ? -0.78 : -0.06, passP)
      posZ = THREE.MathUtils.lerp(-0.38, isMobile ? 0.55 : 0.95, passP)
      rotY = THREE.MathUtils.lerp(0.16, 0.04, passP)
      rotZ = THREE.MathUtils.lerp(-0.045, 0, passP)
      rotX = THREE.MathUtils.lerp(0.08, 0, passP)

      if (t < 2.95) {
        const retP = THREE.MathUtils.smoothstep(t, 2.66, 2.95)
        showPunchArm = true
        armPosZ = THREE.MathUtils.lerp(0.42, -0.08, retP)
        armRotY = THREE.MathUtils.lerp(0.04, 0.35, retP)
        armScaleZ = THREE.MathUtils.lerp(1.32, 0.2, retP)
      }
    } else if (t < 5.55) {
      // Scene 05: Confident Foreground Mascot Pose (EXACT unedited hero sprite!) held >= 2.35s
      const breath = Math.sin(elapsed * 2.1) * 0.02
      posX = (isMobile ? 0.0 : -1.42) + px * 0.06
      posY = (isMobile ? -0.78 : -0.06) + breath
      posZ = isMobile ? 0.55 : 0.95
      rotY = 0.04 + px * 0.07
      rotX = -py * 0.04
    } else {
      // Scene 06 -> 07: Glides smoothly to center and dissolves into LogoMorphSystem
      const mP = THREE.MathUtils.smoothstep(t, 5.55, 5.96)
      posX = THREE.MathUtils.lerp(isMobile ? 0.0 : -1.42, 0, mP)
      posY = THREE.MathUtils.lerp(isMobile ? -0.78 : -0.06, 0.25, mP)
      posZ = THREE.MathUtils.lerp(isMobile ? 0.55 : 0.95, 0.05, mP)
      scaleMult = THREE.MathUtils.lerp(1.0, 0.32, Math.pow(mP, 1.8))
      spriteOpacity = 1 - THREE.MathUtils.smoothstep(t, 5.62, 5.95)
    }

    root.position.set(posX, posY, posZ)
    root.rotation.set(rotX, rotY, rotZ)
    root.scale.setScalar(scaleMult)

    if (spriteGroupRef.current) {
      spriteGroupRef.current.scale.set(baseWidth, fullHeight, 1)
      spriteGroupRef.current.children.forEach((child) => {
        if (child.material && 'opacity' in child.material) {
          child.material.opacity = spriteOpacity
        }
      })
    }

    if (haloRef.current) {
      haloRef.current.scale.set(baseWidth * 1.32, fullHeight * 1.15, 1)
      haloRef.current.material.opacity = spriteOpacity * (t >= 3.1 ? 0.65 : 0.35)
    }

    if (shadowRef.current) {
      const showShadow = t >= 3.0 && t < 5.68
      shadowRef.current.visible = showShadow
      shadowRef.current.position.set(0, -fullHeight * 0.495, -0.05)
      shadowRef.current.scale.set(baseWidth * 0.95, baseWidth * 0.34, 1)
      shadowRef.current.material.opacity = showShadow ? spriteOpacity * 0.85 : 0
    }

    if (punchArmRef.current) {
      punchArmRef.current.visible = showPunchArm
      if (showPunchArm) {
        punchArmRef.current.position.set(isMobile ? 0.22 : 0.3, isMobile ? 0.24 : 0.34, armPosZ)
        punchArmRef.current.rotation.set(armRotX, armRotY, 0)
        punchArmRef.current.scale.set(isMobile ? 0.72 : 0.94, isMobile ? 0.72 : 0.94, armScaleZ)
      }
    }

    if (impactGlowRef.current) {
      const nearImpact = t >= 2.52 && t < 2.86
      impactGlowRef.current.visible = nearImpact
      if (nearImpact && fistRef.current) {
        const p = 1 - Math.abs(t - 2.62) / 0.2
        impactGlowRef.current.scale.setScalar(0.45 + Math.max(0, p) * 0.85)
      }
    }

    if (trailRef.current) {
      trailRef.current.visible = t >= 0.9 && t < 2.95
      if (trailRef.current.visible) {
        for (let i = 0; i < trailCount; i++) {
          const s = trailSeeds[i]
          trailDummy.position.set(
            s.ox + Math.sin(elapsed * 3.5 + s.phase) * 0.14,
            s.oy + Math.cos(elapsed * 2.2 + s.phase) * 0.12,
            s.oz - ((elapsed * 0.8 + s.phase) % 0.8)
          )
          trailDummy.scale.setScalar(s.size)
          trailDummy.updateMatrix()
          trailRef.current.setMatrixAt(i, trailDummy.matrix)
        }
        trailRef.current.instanceMatrix.needsUpdate = true
      }
    }
  })

  return (
    <group ref={rootRef} visible={false}>
      {/* Subtle underwater bubble trail behind approaching mascot */}
      <instancedMesh ref={trailRef} args={[undefined, undefined, trailCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#7DD3FC" transparent opacity={0.35} depthWrite={false} />
      </instancedMesh>

      {/* Atmospheric electric-blue studio rim halo behind mascot */}
      <mesh ref={haloRef} position={[0, 0, -0.06]} renderOrder={18}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={rimTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Soft ground shadow beneath sneakers in foreground stance */}
      <mesh ref={shadowRef} position={[0, -1.8, -0.05]} rotation={[-Math.PI / 2.6, 0, 0]} visible={false}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={groundShadowTex} transparent depthWrite={false} />
      </mesh>

      {/* EXACT Supplied Sea Shark Creative Full-Body 3D Mascot */}
      <group ref={spriteGroupRef}>
        <mesh position={[0, 0, 0]} renderOrder={20}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={mascotTexture}
            transparent
            alphaTest={0.08}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Dynamic 3D Articulated Punching Arm & Fist (matched colors & rolled hoodie sleeve) */}
      <group ref={punchArmRef} visible={false}>
        {/* Hoodie Shoulder & Rolled Upper Sleeve */}
        <mesh position={[0, 0, -0.18]} rotation={[Math.PI / 2, 0, 0]} material={matHoodieNavy} renderOrder={21}>
          <capsuleGeometry args={[0.17, 0.24, 10, 16]} />
        </mesh>
        {/* Dual silver stripes matching right sleeve */}
        <mesh position={[0.16, 0.04, -0.15]} rotation={[0, 0, -0.25]} material={matStripe} renderOrder={21}>
          <boxGeometry args={[0.025, 0.11, 0.08]} />
        </mesh>
        {/* Muscular Shark Forearm */}
        <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={matSkinBlue} renderOrder={21}>
          <capsuleGeometry args={[0.135, 0.28, 12, 16]} />
        </mesh>
        {/* Lighter belly-tone underside muscle line */}
        <mesh position={[0, -0.075, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={matSkinBelly} renderOrder={21}>
          <capsuleGeometry args={[0.085, 0.22, 8, 12]} />
        </mesh>
        {/* Smartwatch Band */}
        <mesh position={[0, 0.01, 0.27]} rotation={[Math.PI / 2, 0, 0]} material={matWristWatch} renderOrder={21}>
          <cylinderGeometry args={[0.145, 0.145, 0.06, 16]} />
        </mesh>
        {/* Heavy Clenched Shark Fist */}
        <group ref={fistRef} position={[0, 0.01, 0.44]}>
          <mesh scale={[1.08, 0.96, 1.12]} material={matSkinBlue} renderOrder={22}>
            <sphereGeometry args={[0.18, 20, 18]} />
          </mesh>
          {[-0.085, -0.028, 0.03, 0.088].map((kx, idx) => (
            <mesh key={idx} position={[kx, -0.02, 0.15]} material={matSkinBlue} renderOrder={22}>
              <sphereGeometry args={[0.048, 12, 12]} />
            </mesh>
          ))}
          {/* Kinetic Strike Flash Sphere */}
          <mesh ref={impactGlowRef} position={[0, 0, 0.18]} visible={false} renderOrder={23}>
            <sphereGeometry args={[0.24, 16, 16]} />
            <meshBasicMaterial color="#BAE6FD" transparent opacity={0.42} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
