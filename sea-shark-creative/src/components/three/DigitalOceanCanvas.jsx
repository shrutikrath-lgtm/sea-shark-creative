import { Component, Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import OceanEnvironment from './OceanEnvironment'
import AbstractShark from './AbstractShark'
import FallbackOceanVisual from './FallbackOceanVisual'

class CanvasErrorBoundary extends Component {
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

export default function DigitalOceanCanvas({
  introProgressRef,
  scrollProgressRef,
  isMobile,
  prefersReducedMotion,
  webglSupported,
}) {
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (prefersReducedMotion) return
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = -((e.clientY / window.innerHeight) * 2 - 1)
      pointerRef.current.x = nx
      pointerRef.current.y = ny
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [prefersReducedMotion])

  if (!webglSupported || prefersReducedMotion) {
    return <FallbackOceanVisual />
  }

  return (
    <CanvasErrorBoundary fallback={<FallbackOceanVisual />}>
      <div className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0.25, 5.4], fov: isMobile ? 52 : 42, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <OceanEnvironment
              pointerRef={pointerRef}
              introProgressRef={introProgressRef}
              isMobile={isMobile}
            />
            <AbstractShark
              pointerRef={pointerRef}
              introProgressRef={introProgressRef}
              scrollProgressRef={scrollProgressRef}
              isMobile={isMobile}
            />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}
