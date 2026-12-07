import { Component, Suspense, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import InteractivePixelField from './InteractivePixelField'
import SocialGlassWall from './SocialGlassWall'
import MuscularSharkMascot from './MuscularSharkMascot'
import LogoMorphSystem from './LogoMorphSystem'

class IntroCanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null
    }
    return this.props.children
  }
}

const WAVE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const WAVE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    float wave1 = sin(vUv.x * 6.5 - uTime * 2.0) * 0.08 + 0.44;
    float wave2 = cos(vUv.x * 4.5 + uTime * 1.5) * 0.07 + 0.56;
    float band1 = exp(-pow((vUv.y - wave1) / 0.1, 2.0));
    float band2 = exp(-pow((vUv.y - wave2) / 0.13, 2.0));

    vec3 deepBlue = vec3(0.03, 0.14, 0.42);
    vec3 electric = vec3(0.12, 0.46, 0.9);
    vec3 champagne = vec3(0.88, 0.85, 0.78);

    vec3 col = mix(deepBlue, electric, band2) + champagne * band1 * 0.35;
    float alpha = (band1 * 0.38 + band2 * 0.36) * uOpacity * smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
    gl_FragColor = vec4(col, alpha);
  }
`

function OceanWaveBackdrop({ timelineRef }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
        },
        vertexShader: WAVE_VERT,
        fragmentShader: WAVE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  )

  useFrame((state) => {
    const t = timelineRef?.current?.time ?? 0
    mat.uniforms.uTime.value = state.clock.getElapsedTime()
    const inP = THREE.MathUtils.smoothstep(t, 2.95, 3.6)
    const outP = 1 - THREE.MathUtils.smoothstep(t, 5.42, 5.85)
    mat.uniforms.uOpacity.value = inP * outP
  })

  return (
    <mesh position={[0, -0.15, -2.2]} material={mat}>
      <planeGeometry args={[15, 6.4]} />
    </mesh>
  )
}

function IntroCameraRig({ pointerRef, timelineRef, isMobile }) {
  const baseZ = isMobile ? 8.8 : 6.7

  useFrame((state) => {
    const t = timelineRef?.current?.time ?? 0
    const px = pointerRef?.current?.x ?? 0
    const py = pointerRef?.current?.y ?? 0

    let targetX = px * 0.16
    let targetY = py * 0.12
    let targetZ = baseZ
    let lookY = 0

    if (t < 0.95) {
      // Scene 01: Wide architectural reveal of smoked glass social wall & rising question mark
      const p = THREE.MathUtils.smoothstep(t, 0, 0.95)
      targetZ = THREE.MathUtils.lerp(baseZ + 0.55, baseZ - 0.12, p)
    } else if (t < 2.25) {
      // Scene 02 -> 03B: Frame approaching shark behind smoked glass & preparation coil
      const p = THREE.MathUtils.smoothstep(t, 0.95, 2.2)
      targetX = THREE.MathUtils.lerp(0, isMobile ? -0.18 : -0.35, p) + px * 0.12
      targetY = THREE.MathUtils.lerp(0.15, isMobile ? -0.12 : -0.05, p)
      targetZ = THREE.MathUtils.lerp(baseZ - 0.12, isMobile ? 8.5 : 6.35, p)
      lookY = isMobile ? -0.1 : -0.05
    } else if (t < 2.7) {
      // Scene 03C: Dramatic subtle push-in into slow-motion glass punch impact
      const p = THREE.MathUtils.smoothstep(t, 2.25, 2.62)
      targetX = THREE.MathUtils.lerp(isMobile ? -0.18 : -0.35, 0.0, p)
      targetY = isMobile ? -0.1 : -0.04
      targetZ = THREE.MathUtils.lerp(isMobile ? 8.5 : 6.35, isMobile ? 7.95 : 5.85, p)
      lookY = -0.04
    } else if (t < 5.55) {
      // Scene 04 -> 05: Pull back cleanly for full-body mascot foreground hero + 2.35s readable headline
      const p = THREE.MathUtils.smoothstep(t, 2.7, 3.35)
      targetX = px * 0.12
      targetY = isMobile ? -0.18 : -0.08
      targetZ = THREE.MathUtils.lerp(isMobile ? 7.95 : 5.85, isMobile ? 8.85 : 6.65, p)
      lookY = isMobile ? -0.2 : -0.1
    } else {
      // Scene 06 -> 07: Center gracefully into official logo reveal
      const p = THREE.MathUtils.smoothstep(t, 5.55, 6.0)
      targetX = THREE.MathUtils.lerp(targetX, 0, p)
      targetY = THREE.MathUtils.lerp(targetY, 0, p)
      targetZ = THREE.MathUtils.lerp(isMobile ? 8.85 : 6.65, isMobile ? 7.8 : 5.8, p)
      lookY = THREE.MathUtils.lerp(isMobile ? -0.2 : -0.1, 0, p)
    }

    // Damped cinematic camera shake right at punch impact (t = 2.62s)
    let shakeX = 0
    let shakeY = 0
    if (t >= 2.62 && t < 3.35) {
      const age = t - 2.62
      const amp = 0.21 * Math.exp(-age * 5.6)
      shakeX = Math.sin(age * 60) * amp
      shakeY = Math.cos(age * 52) * amp * 0.72
    }

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX + shakeX, 0.12)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY + shakeY, 0.12)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.1)
    state.camera.lookAt(0, lookY, 0)
  })

  return null
}

export default function Intro3DScene({ pointerRef, timelineRef, isMobile, fallback }) {
  return (
    <IntroCanvasErrorBoundary fallback={fallback}>
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 1.75]}
        camera={{ position: [0, 0, isMobile ? 8.9 : 6.8], fov: isMobile ? 48 : 42, near: 0.1, far: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.44} color="#1A3C82" />
        <hemisphereLight args={['#7DD3FC', '#040A18', 0.92]} />

        <directionalLight position={[3.2, 5.2, 4.8]} intensity={2.8} color="#E0F2FE" />
        <spotLight position={[-4.5, 3.0, -1.5]} angle={0.62} penumbra={1} intensity={3.2} color="#38BDF8" />
        <pointLight position={[3.6, -2.2, 1.6]} intensity={1.35} color="#2563EB" />
        <pointLight position={[0, 1.5, 3.5]} intensity={1.1} color="#F7EFE2" />

        <Suspense fallback={null}>
          <IntroCameraRig pointerRef={pointerRef} timelineRef={timelineRef} isMobile={isMobile} />
          <InteractivePixelField pointerRef={pointerRef} timelineRef={timelineRef} isMobile={isMobile} />
          <OceanWaveBackdrop timelineRef={timelineRef} />
          <SocialGlassWall timelineRef={timelineRef} isMobile={isMobile} />
          <MuscularSharkMascot timelineRef={timelineRef} pointerRef={pointerRef} isMobile={isMobile} />
          <LogoMorphSystem timelineRef={timelineRef} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </IntroCanvasErrorBoundary>
  )
}
