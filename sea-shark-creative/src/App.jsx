import { useCallback, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import CustomCursor from './components/ui/CustomCursor'
import DepthProgressRail from './components/ui/DepthProgressRail'
import InteractivePixelOcean from './components/ocean/InteractivePixelOcean'
import IntroExperience from './components/IntroExperience'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Deliverables from './components/Deliverables'
import Workflow from './components/Workflow'
import Why from './components/Why'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useMotionPreferences } from './hooks/useMotionPreferences'
import { useSmoothScroll } from './hooks/useSmoothScroll'

const INTRO_SEEN_KEY = 'ssc_intro_seen_v4'

export default function App() {
  const { prefersReducedMotion, isMobile, webglSupported } = useMotionPreferences()

  const skipOnInit = (() => {
    if (prefersReducedMotion || typeof window === 'undefined') return true
    if (window.location.search.includes('skipIntro=1')) return true
    if (window.location.search.includes('replayIntro=1')) return false
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) === '1'
    } catch {
      return false
    }
  })()

  const [introActive, setIntroActive] = useState(!skipOnInit)
  const [introComplete, setIntroComplete] = useState(skipOnInit)
  const [oceanPrewarmed, setOceanPrewarmed] = useState(skipOnInit)
  const introProgressRef = useRef(skipOnInit ? 1 : 0)

  useSmoothScroll({
    enabled: !prefersReducedMotion,
    locked: introActive,
  })

  const handleIntroNearEnd = useCallback(() => {
    setOceanPrewarmed(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1')
    } catch {
      // Ignore storage access errors in private browsing
    }
    setIntroActive(false)
    setIntroComplete(true)
    setOceanPrewarmed(true)
    introProgressRef.current = 1
  }, [])

  const handleReplayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem(INTRO_SEEN_KEY)
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    introProgressRef.current = 0
    setOceanPrewarmed(false)
    setIntroComplete(false)
    setIntroActive(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor disabled={prefersReducedMotion || isMobile} resetKey={introActive} />

      <IntroExperience
        active={introActive}
        introProgressRef={introProgressRef}
        onNearEnd={handleIntroNearEnd}
        onComplete={handleIntroComplete}
        prefersReducedMotion={prefersReducedMotion}
        isMobile={isMobile}
        webglSupported={webglSupported}
      />

      <Navbar introComplete={introComplete} />
      <DepthProgressRail visible={introComplete} />
      <InteractivePixelOcean
        enabled={oceanPrewarmed || introComplete}
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
      />

      <main className="relative z-[2]">
        <Hero
          introProgressRef={introProgressRef}
          introComplete={introComplete}
          onReplayIntro={handleReplayIntro}
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
          webglSupported={webglSupported}
        />
        <About />
        <Services />
        <Deliverables />
        <Workflow />
        <Why />
        <Team />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
