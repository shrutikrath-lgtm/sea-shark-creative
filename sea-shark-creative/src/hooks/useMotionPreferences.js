import { useEffect, useState } from 'react'

export function checkWebGLSupport() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function useMotionPreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  })

  const [webglSupported, setWebglSupported] = useState(() => checkWebGLSupport())

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (e) => setPrefersReducedMotion(e.matches)
    motionQuery.addEventListener('change', onMotionChange)

    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize, { passive: true })

    setWebglSupported(checkWebGLSupport())

    return () => {
      motionQuery.removeEventListener('change', onMotionChange)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return { prefersReducedMotion, isMobile, webglSupported }
}
