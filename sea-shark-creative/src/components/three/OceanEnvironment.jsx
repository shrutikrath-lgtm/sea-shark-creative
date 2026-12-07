import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const RAY_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const RAY_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColorBlue;
  uniform vec3 uColorSand;
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    float vertical = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.18, 1.0 - vUv.y);
    float topFade = pow(vUv.y, 1.3);
    float edge = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);

    float wave1 = sin(vUv.x * 14.0 + uTime * 0.55 + uSeed) * 0.5 + 0.5;
    float wave2 = sin(vUv.x * 24.0 - uTime * 0.42 + uSeed * 1.7) * 0.5 + 0.5;
    float shimmer = mix(0.45, 1.0, wave1 * wave2);

    vec3 col = mix(uColorBlue, uColorSand, 0.28 * topFade);
    float alpha = edge * topFade * shimmer * uOpacity * (0.45 + 0.55 * vertical);

    gl_FragColor = vec4(col, alpha);
  }
`

const PARTICLE_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aMix;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vMix;
  varying float vAlpha;

  void main() {
    vMix = aMix;
    vec3 pos = position;

    pos.y += mod(uTime * 0.14 + aPhase, 8.0) - 4.0;
    pos.x += sin(uTime * 0.35 + aPhase * 3.1) * 0.28;
    pos.z += cos(uTime * 0.28 + aPhase * 2.3) * 0.22;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(1.0, -mvPosition.z);

    gl_PointSize = aScale * uPixelRatio * (18.0 / dist);
    vAlpha = smoothstep(14.0, 2.5, dist) * (0.45 + 0.55 * sin(uTime * 1.4 + aPhase * 6.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`

const PARTICLE_FRAGMENT = /* glsl */ `
  uniform vec3 uBlue;
  uniform vec3 uSand;

  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float radial = pow(1.0 - d * 2.0, 2.2);
    vec3 col = mix(uBlue, uSand, vMix);
    gl_FragColor = vec4(col, radial * vAlpha * 0.85);
  }
`

const CAUSTIC_FLOOR_VERTEX = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.55 + uTime * 0.75) * cos(pos.y * 0.55 - uTime * 0.6);
    float w2 = sin(pos.x * 1.15 - uTime * 0.5 + pos.y * 0.8) * 0.45;
    float w = (w1 + w2) * 0.22;
    pos.z += w;
    vWave = w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const CAUSTIC_FLOOR_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorBlue;
  uniform vec3 uColorSand;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    float distFromCenter = length(vUv - 0.5) * 2.0;
    float vignette = smoothstep(1.0, 0.12, distFromCenter);

    // Organic underwater caustic light ribbons instead of wireframe grid lines
    float c1 = sin(vUv.x * 26.0 + vWave * 6.0 + uTime * 0.65);
    float c2 = cos(vUv.y * 24.0 - vWave * 5.0 - uTime * 0.5);
    float causticNet = pow(max(0.0, 1.0 - abs(c1 + c2) * 0.85), 3.2);

    float swell = smoothstep(0.04, 0.25, vWave);
    vec3 col = mix(uColorBlue, uColorSand, causticNet * 0.55 + swell * 0.25);
    float alpha = (causticNet * 0.2 + swell * 0.08) * vignette;

    gl_FragColor = vec4(col, alpha);
  }
`

function VolumetricRays({ introProgressRef }) {
  const configs = useMemo(
    () => [
      { pos: [-2.8, 2.4, -3.4], rot: [0.1, 0.2, -0.26], scale: [3.0, 11.0, 1], seed: 0.4, opacity: 0.32 },
      { pos: [0.5, 2.7, -4.3], rot: [0.08, -0.1, -0.18], scale: [3.8, 12.0, 1], seed: 1.9, opacity: 0.36 },
      { pos: [3.2, 2.2, -3.1], rot: [0.12, -0.22, -0.22], scale: [2.8, 10.2, 1], seed: 3.1, opacity: 0.28 },
      { pos: [-0.8, 2.9, -5.8], rot: [0.05, 0.12, -0.14], scale: [4.6, 12.6, 1], seed: 4.5, opacity: 0.24 },
    ],
    []
  )

  const materials = useMemo(
    () =>
      configs.map(
        (c) =>
          new THREE.ShaderMaterial({
            uniforms: {
              uTime: { value: 0 },
              uSeed: { value: c.seed },
              uColorBlue: { value: new THREE.Color('#3578F0') },
              uColorSand: { value: new THREE.Color('#F5E8D6') },
              uOpacity: { value: c.opacity },
            },
            vertexShader: RAY_VERTEX,
            fragmentShader: RAY_FRAGMENT,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
          })
      ),
    [configs]
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const introP = introProgressRef?.current ?? 1
    const rayFade = THREE.MathUtils.smoothstep(introP, 0.04, 0.45)
    materials.forEach((mat, i) => {
      mat.uniforms.uTime.value = t
      mat.uniforms.uOpacity.value = configs[i].opacity * rayFade
    })
  })

  return (
    <group>
      {configs.map((c, idx) => (
        <mesh key={idx} position={c.pos} rotation={c.rot} scale={c.scale} material={materials[idx]}>
          <planeGeometry args={[1, 1, 1, 1]} />
        </mesh>
      ))}
    </group>
  )
}

function MarineParticles({ count = 380 }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1 },
          uBlue: { value: new THREE.Color('#70A6FF') },
          uSand: { value: new THREE.Color('#F5E8D6') },
        },
        vertexShader: PARTICLE_VERTEX,
        fragmentShader: PARTICLE_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  )

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const phases = new Float32Array(count)
    const mixes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7
      positions[i * 3 + 2] = (Math.random() - 0.5) * 11 - 1.5
      scales[i] = 0.55 + Math.random() * 1.9
      phases[i] = Math.random() * Math.PI * 2
      mixes[i] = Math.random() > 0.7 ? 0.92 : 0.18
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geom.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    geom.setAttribute('aMix', new THREE.BufferAttribute(mixes, 1))
    return geom
  }, [count])

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime()
  })

  return <points geometry={geometry} material={material} />
}

function CausticFloor() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColorBlue: { value: new THREE.Color('#1D58D1') },
          uColorSand: { value: new THREE.Color('#F5E8D6') },
        },
        vertexShader: CAUSTIC_FLOOR_VERTEX,
        fragmentShader: CAUSTIC_FLOOR_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  )

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime()
  })

  return (
    <mesh position={[0, -3.2, -2.2]} rotation={[-Math.PI / 2, 0, 0]} material={material}>
      <planeGeometry args={[26, 26, 56, 56]} />
    </mesh>
  )
}

export default function OceanEnvironment({ pointerRef, introProgressRef, isMobile }) {
  const keyLightRef = useRef()
  const rimLightRef = useRef()
  const sandBounceRef = useRef()

  useFrame((state) => {
    const px = pointerRef?.current?.x ?? 0
    const py = pointerRef?.current?.y ?? 0
    const introP = introProgressRef?.current ?? 1
    const lightFade = THREE.MathUtils.smoothstep(introP, 0.04, 0.55)
    const introSweep = 1 - Math.pow(1 - Math.min(1, Math.max(0, introP)), 2.5)

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 4.2 * lightFade
      keyLightRef.current.position.x = 2.8 + px * 1.6
      keyLightRef.current.position.y = 5.8 + py * 0.9
    }

    if (rimLightRef.current) {
      rimLightRef.current.intensity = 3.4 * lightFade
    }

    if (sandBounceRef.current) {
      sandBounceRef.current.intensity = 1.6 * lightFade
    }

    // Cinematic camera sweep during intro settling into smooth pointer parallax
    const targetCamX = THREE.MathUtils.lerp(-1.1, px * 0.45, introSweep)
    const targetCamY = THREE.MathUtils.lerp(-0.35, 0.25 + py * 0.28, introSweep)
    const targetCamZ = THREE.MathUtils.lerp(4.4, 5.4, introSweep)

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.05)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05)
    state.camera.lookAt(0.25, 0, -0.6)
  })

  return (
    <>
      <fog attach="fog" args={['#040B1A', 5.2, 16.0]} />

      <ambientLight intensity={0.38} color="#1E4699" />
      <hemisphereLight args={['#4D8DFF', '#040B1A', 1.05]} />

      {/* Overhead surface key light */}
      <directionalLight ref={keyLightRef} position={[2.8, 5.8, 3.4]} intensity={4.2} color="#B8D4FF" />

      {/* Warm sand rim backlight sculpting the shark silhouette */}
      <spotLight
        ref={rimLightRef}
        position={[-4.2, 2.8, -4.2]}
        angle={0.75}
        penumbra={1}
        intensity={3.4}
        color="#F5E8D6"
      />

      {/* Warm sand subtle under-bounce light */}
      <pointLight ref={sandBounceRef} position={[2.6, -2.2, 2.8]} intensity={1.6} color="#F5E8D6" />

      {/* Deep cobalt side fill */}
      <pointLight position={[-3.2, -1.6, 2.2]} intensity={1.5} color="#1854C4" />

      <VolumetricRays introProgressRef={introProgressRef} />
      <MarineParticles count={isMobile ? 160 : 400} />
      {!isMobile && <CausticFloor />}
    </>
  )
}
