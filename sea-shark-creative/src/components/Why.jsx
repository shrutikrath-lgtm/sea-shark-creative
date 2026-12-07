import Section from './Section'
import Reveal from './Reveal'
import { why } from '../data/content'

export default function Why() {
  return (
    <div className="relative bg-deep">
      {/* Fluid wave shader-inspired transition into warm sand */}
      <div className="pointer-events-none overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 72" className="block h-10 w-full text-sand sm:h-16" preserveAspectRatio="none">
          <path
            d="M0,44 C260,8 520,68 780,36 C1040,4 1240,56 1440,26 L1440,72 L0,72 Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <Section id="why" tone="sand" className="!pt-12 sm:!pt-16">
      <div className="grid gap-10 border-b border-ocean/20 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <Reveal variant="clip">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-ocean/70">
            {why.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.7rem)] font-medium leading-[1.02] text-ocean">
            {why.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="text-lg leading-relaxed text-charcoal/85">{why.intro}</p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {why.points.map((point, idx) => (
          <Reveal key={point.title} delay={idx * 0.05}>
            <article className="group h-full border-t border-ocean/25 pt-6 transition-colors hover:border-ocean">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.22em] text-ocean/55">
                <span>Pillar {String(idx + 1).padStart(2, '0')}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-ocean/40 transition-transform duration-300 group-hover:scale-150 group-hover:bg-ocean" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ocean">
                {point.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-charcoal/85">{point.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
    </div>
  )
}
