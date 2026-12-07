import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Generates a lofted, hydrodynamically tapered shark fuselage BufferGeometry
 * spanning z from +2.4 (rostrum tip) to -2.55 (caudal peduncle).
 */
function createSharkBodyGeometry(lengthSegments = 72, radialSegments = 32) {
  const geom = new THREE.BufferGeometry()
  const positions = []
  const uvs = []
  const indices = []

  const zStart = 2.4
  const zEnd = -2.55
  const totalLen = zStart - zEnd

  for (let i = 0; i <= lengthSegments; i++) {
    const t = i / lengthSegments // 0 = snout, 1 = tail base
    const z = zStart - t * totalLen

    let radiusX = 0
    let radiusY = 0
    let yOffset = 0

    if (t < 0.06) {
      const k = t / 0.06
      radiusX = 0.01 + Math.pow(k, 0.78) * 0.115
      radiusY = 0.008 + Math.pow(k, 0.82) * 0.1
      yOffset = -0.05 * (1 - k)
    } else if (t < 0.36) {
      const k = (t - 0.06) / 0.3
      const ease = Math.sin(k * Math.PI * 0.5)
      radiusX = 0.125 + ease * 0.235
      radiusY = 0.108 + ease * 0.295
      yOffset = Math.sin(k * Math.PI) * 0.055
    } else {
      const k = (t - 0.36) / 0.64
      const taper = Math.pow(1 - k, 1.48)
      radiusX = 0.036 + taper * 0.324
      radiusY = 0.05 + taper * 0.353
      yOffset = 0.01 * (1 - k)
    }

    // Subtle sculpted gill slits around t = 0.22..0.30
    const gillZone = Math.exp(-Math.pow((t - 0.255) / 0.036, 2))
    const gillRipple = Math.sin(t * 220) * 0.015 * gillZone

    for (let j = 0; j <= radialSegments; j++) {
      const u = j / radialSegments
      const theta = u * Math.PI * 2
      const cosT = Math.cos(theta)
      const sinT = Math.sin(theta)

      const dorsalPeak = sinT > 0 ? 1 + 0.16 * Math.pow(sinT, 2) : 0.84
      const lateralKeel =
        t > 0.72 ? 1 + 0.3 * Math.pow(Math.abs(cosT), 4) * ((t - 0.72) / 0.28) : 1

      const x = cosT * (radiusX + gillRipple) * lateralKeel
      const y = sinT * radiusY * dorsalPeak + yOffset

      positions.push(x, y, z)
      uvs.push(u, t)
    }
  }

  const stride = radialSegments + 1
  for (let i = 0; i < lengthSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j
      const b = a + stride
      const c = a + stride + 1
      const d = a + 1
      indices.push(a, b, d)
      indices.push(b, c, d)
    }
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geom.setIndex(indices)
  geom.computeVertexNormals()
  geom.userData.basePositions = new Float32Array(positions)
  return geom
}

function createSweptFinGeometry(points, depth = 0.048, bevelSize = 0.024) {
  const shape = new THREE.Shape()
  shape.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const midX = (prev[0] + curr[0]) * 0.5
    const midY = (prev[1] + curr[1]) * 0.5
    shape.quadraticCurveTo(prev[0], prev[1], midX, midY)
  }
  shape.closePath()

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize: bevelSize * 0.72,
    bevelSegments: 4,
    curveSegments: 24,
  })
  geom.translate(0, 0, -depth * 0.5)
  geom.computeVertexNormals()
  return geom
}

const FRESNEL_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const FRESNEL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSandColor;
  uniform vec3 uBlueColor;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.25);

    // Smooth traveling hydrodynamic pulse along the body without harsh wireframe lines
    float pulse = 0.5 + 0.5 * sin(vLocalPos.z * 2.2 + uTime * 2.2);
    float dorsalHighlight = smoothstep(-0.15, 0.45, vLocalPos.y);

    vec3 rimCol = mix(uBlueColor, uSandColor, fresnel * 0.65 + dorsalHighlight * 0.28 + pulse * 0.15);
    float alpha = fresnel * (0.58 + pulse * 0.25) * uIntensity;

    gl_FragColor = vec4(rimCol, clamp(alpha, 0.0, 0.88));
  }
`

export default function AbstractShark({ pointerRef, introProgressRef, scrollProgressRef, isMobile }) {
  const rootRef = useRef()
  const tailGroupRef = useRef()
  const dorsalRef = useRef()

  const { bodyGeom, shellGeom, dorsalGeom, secondDorsalGeom, pectoralGeom, caudalGeom } = useMemo(() => {
    const lSeg = isMobile ? 48 : 72
    const rSeg = isMobile ? 22 : 32
    const bGeom = createSharkBodyGeometry(lSeg, rSeg)
    const sGeom = bGeom.clone()
    sGeom.userData.basePositions = new Float32Array(bGeom.userData.basePositions)

    const dGeom = createSweptFinGeometry(
      [
        [0.5, 0.0],
        [0.25, 0.46],
        [-0.08, 0.92],
        [-0.38, 1.02],
        [-0.22, 0.54],
        [-0.25, 0.14],
        [-0.36, 0.0],
      ],
      0.042,
      0.022
    )
    dGeom.rotateY(Math.PI / 2)

    const sdGeom = createSweptFinGeometry(
      [
        [0.16, 0.0],
        [0.02, 0.24],
        [-0.15, 0.26],
        [-0.09, 0.08],
        [-0.12, 0.0],
      ],
      0.024,
      0.012
    )
    sdGeom.rotateY(Math.PI / 2)

    const pGeom = createSweptFinGeometry(
      [
        [0.34, 0.0],
        [0.08, 0.62],
        [-0.28, 1.12],
        [-0.44, 1.18],
        [-0.36, 0.65],
        [-0.28, 0.18],
        [-0.24, 0.0],
      ],
      0.032,
      0.018
    )
    pGeom.rotateX(Math.PI / 2)

    const cGeom = createSweptFinGeometry(
      [
        [0.14, 0.08],
        [-0.18, 0.58],
        [-0.6, 1.2],
        [-0.76, 1.3],
        [-0.48, 0.68],
        [-0.32, 0.08],
        [-0.46, -0.48],
        [-0.66, -0.86],
        [-0.34, -0.6],
        [-0.06, -0.14],
      ],
      0.036,
      0.018
    )
    cGeom.rotateY(Math.PI / 2)

    return {
      bodyGeom: bGeom,
      shellGeom: sGeom,
      dorsalGeom: dGeom,
      secondDorsalGeom: sdGeom,
      pectoralGeom: pGeom,
      caudalGeom: cGeom,
    }
  }, [isMobile])

  // Rich glossy abyssal obsidian-cobalt sculptural material catching surface rays & sand rim lights
  const skinMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0E327A'),
        emissive: new THREE.Color('#06173A'),
        emissiveIntensity: 0.72,
        metalness: 0.52,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        ior: 1.52,
        reflectivity: 0.95,
      }),
    []
  )

  const rimShaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSandColor: { value: new THREE.Color('#F5E8D6') },
          uBlueColor: { value: new THREE.Color('#4E8EFF') },
          uIntensity: { value: 1.0 },
        },
        vertexShader: FRESNEL_VERTEX,
        fragmentShader: FRESNEL_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  )

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const introP = introProgressRef?.current ?? 1
    const scrollP = scrollProgressRef?.current ?? 0
    const px = pointerRef?.current?.x ?? 0
    const py = pointerRef?.current?.y ?? 0

    rimShaderMaterial.uniforms.uTime.value = t

    const applySpineWave = (geometry) => {
      const posAttr = geometry.attributes.position
      const base = geometry.userData.basePositions
      if (!base) return

      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3]
        const by = base[i * 3 + 1]
        const bz = base[i * 3 + 2]

        const distFromSnout = Math.max(0, (2.4 - bz) / 4.95)
        const amp = Math.pow(distFromSnout, 1.65) * 0.35
        const wave = Math.sin(t * 2.1 - distFromSnout * 4.2) * amp
        posAttr.setXYZ(i, bx + wave, by, bz)
      }
      posAttr.needsUpdate = true
    }

    applySpineWave(bodyGeom)
    applySpineWave(shellGeom)

    if (tailGroupRef.current) {
      const tailWave = Math.sin(t * 2.1 - 4.2) * 0.35
      const tailYaw = Math.cos(t * 2.1 - 4.35) * 0.3
      tailGroupRef.current.position.x = tailWave
      tailGroupRef.current.rotation.y = tailYaw
    }

    if (dorsalRef.current) {
      dorsalRef.current.position.x = Math.sin(t * 2.1 - 0.36 * 4.2) * Math.pow(0.36, 1.65) * 0.35
      dorsalRef.current.rotation.z = Math.cos(t * 2.1 - 1.5) * 0.04
    }

    if (rootRef.current) {
      const introEase = 1 - Math.pow(1 - Math.min(1, Math.max(0, introP)), 3)
      const startX = -3.8
      const startY = -1.7
      const startZ = -6.8

      const heroX = isMobile ? 0.12 : 1.55
      const heroY = isMobile ? 0.35 : 0.18
      const heroZ = isMobile ? -1.8 : -0.85

      const scrollX = heroX - scrollP * 3.0
      const scrollY = heroY - scrollP * 1.1 + Math.sin(t * 0.72) * 0.12
      const scrollZ = heroZ - scrollP * 2.5

      const targetX = THREE.MathUtils.lerp(startX, scrollX, introEase) + px * 0.38
      const targetY = THREE.MathUtils.lerp(startY, scrollY, introEase) + py * 0.24
      const targetZ = THREE.MathUtils.lerp(startZ, scrollZ, introEase)

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, Math.min(1, delta * 3.2))
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, Math.min(1, delta * 3.2))
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, Math.min(1, delta * 3.2))

      // Sleek 3/4 lateral profile showing full dorsal, pectoral & lunate tail silhouette
      const baseRotY = THREE.MathUtils.lerp(-0.45, -1.12 - scrollP * 0.45, introEase) + px * 0.18
      const baseRotX = THREE.MathUtils.lerp(0.22, 0.08 + scrollP * 0.16, introEase) - py * 0.12
      const baseRotZ = THREE.MathUtils.lerp(0.18, -0.06 + Math.sin(t * 0.6) * 0.04, introEase) - px * 0.1

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, baseRotY, Math.min(1, delta * 3.0))
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, baseRotX, Math.min(1, delta * 3.0))
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, baseRotZ, Math.min(1, delta * 3.0))
    }
  })

  return (
    <group ref={rootRef} scale={isMobile ? 0.82 : 1.12} position={[-3.8, -1.7, -6.8]}>
      {/* Main Sculpted Hydrodynamic Fuselage */}
      <mesh geometry={bodyGeom} material={skinMaterial} castShadow receiveShadow />

      {/* Fresnel Sand + Ocean Rim Glow Shell */}
      <mesh geometry={shellGeom} material={rimShaderMaterial} scale={[1.009, 1.009, 1.003]} />

      {/* Primary Dorsal Fin */}
      <group ref={dorsalRef} position={[0, 0.45, 0.25]}>
        <mesh geometry={dorsalGeom} material={skinMaterial} />
        <mesh geometry={dorsalGeom} material={rimShaderMaterial} scale={[1.02, 1.01, 1.01]} />
      </group>

      {/* Secondary Dorsal Fin */}
      <group position={[0, 0.17, -1.52]}>
        <mesh geometry={secondDorsalGeom} material={skinMaterial} />
      </group>

      {/* Port & Starboard Pectoral Hydrofoils */}
      <group position={[0.37, -0.18, 0.55]} rotation={[0.08, 0.06, -0.32]}>
        <mesh geometry={pectoralGeom} material={skinMaterial} />
        <mesh geometry={pectoralGeom} material={rimShaderMaterial} scale={[1.015, 1.015, 1.015]} />
      </group>
      <group position={[-0.37, -0.18, 0.55]} rotation={[0.08, -0.06, 0.32]} scale={[-1, 1, 1]}>
        <mesh geometry={pectoralGeom} material={skinMaterial} />
        <mesh geometry={pectoralGeom} material={rimShaderMaterial} scale={[1.015, 1.015, 1.015]} />
      </group>

      {/* Crescent Caudal Tail Fin */}
      <group ref={tailGroupRef} position={[0, 0.02, -2.42]}>
        <mesh geometry={caudalGeom} material={skinMaterial} />
        <mesh geometry={caudalGeom} material={rimShaderMaterial} scale={[1.02, 1.01, 1.01]} />
      </group>
    </group>
  )
}
