import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Section from './Section'
import Reveal from './Reveal'
import { workflow } from '../data/content'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

gsap.registerPlugin(ScrollTrigger)

export default function Workflow() {
  const containerRef = useRef(null)
  const lineRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)
  const { prefersReducedMotion } = useMotionPreferences()

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        )
      }

      const nodes = containerRef.current.querySelectorAll('.workflow-step')
      nodes.forEach((node, idx) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <Section id="workflow" tone="deep" className="border-t border-sand/10">
      <div ref={containerRef} className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Sticky Left Editorial Header */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-sand/65">
            {workflow.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4.5rem)] font-medium leading-[1.02] text-sand">
            {workflow.heading}
          </h2>

          <div className="mt-10 hidden items-baseline gap-4 border-t border-sand/15 pt-6 lg:flex">
            <span className="font-display text-5xl font-semibold text-sand">
              {String(activeStep + 1).padStart(2, '0')}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-sand/50">
              / {String(workflow.steps.length).padStart(2, '0')} — {workflow.steps[activeStep]?.title}
            </span>
          </div>
        </div>

        {/* Right Animated Depth Timeline */}
        <ol className="relative pl-2">
          {/* Background guide rail */}
          <span
            className="absolute bottom-8 left-[1.65rem] top-8 w-px bg-sand/15"
            aria-hidden="true"
          />
          {/* Scrubbed illuminated progress rail */}
          <span
            ref={lineRef}
            className="absolute bottom-8 left-[1.65rem] top-8 w-px origin-top bg-sand"
            aria-hidden="true"
          />

          {workflow.steps.map((step, i) => {
            const isActive = i <= activeStep
            return (
              <Reveal key={step.title} delay={i * 0.03}>
                <li className="workflow-step relative flex gap-6 pb-10 last:pb-0 sm:gap-8">
                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-display text-base font-semibold transition-all duration-300 ${
                      isActive
                        ? 'border-sand bg-sand text-abyss shadow-[0_0_25px_rgba(245,232,214,0.3)]'
                        : 'border-sand/30 bg-abyss text-sand/70'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex-1 rounded-2xl border border-sand/10 bg-abyss/50 p-6 transition-colors duration-300 hover:border-sand/30">
                    <h3 className="font-display text-2xl font-medium text-sand">{step.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-sand/75">{step.text}</p>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
