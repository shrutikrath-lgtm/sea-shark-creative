import Section from './Section'
import Reveal from './Reveal'
import MehulVideographerPortrait from './team/MehulVideographerPortrait'
import ShivamDeveloperPortrait from './team/ShivamDeveloperPortrait'
import ShrutiCreativePortrait from './team/ShrutiCreativePortrait'
import { team } from '../data/content'

export default function Team() {
  return (
    <Section id="team" tone="abyss">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-sand/15 pb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-sand/65">
            06 / The Crew
          </span>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1.02] text-sand">
            Our Team
          </h2>
        </div>
        <p className="max-w-md text-sm uppercase tracking-[0.22em] text-sand/60">
          Independent minds crafting motion, strategy &amp; brand systems.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {team.map((member, idx) => {
          const initials = member.name
            .split(' ')
            .map((w) => w[0])
            .join('')
          const isMehul = member.name === 'Shrimali Mehul'
          const isShivam = member.name === 'Shivam Bhardwaj'
          const isShruti = member.name === 'Shruti Rath'
          const hasPortrait = isMehul || isShivam || isShruti

          return (
            <Reveal key={member.name} delay={idx * 0.08} variant="clip">
              <article
                data-cursor="CREW"
                className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-sand/15 bg-gradient-to-b from-deep to-abyss p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-sand/45 sm:p-10"
              >
                {/* Radial atmospheric sheen on hover */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-cobalt/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-sand/50">
                    {String(idx + 1).padStart(2, '0')} / STUDIO
                  </span>
                  <span
                    className="font-display text-6xl font-semibold leading-none text-sand/15 transition-colors duration-500 group-hover:text-sand/40"
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                </div>

                {isMehul && <MehulVideographerPortrait />}
                {isShivam && <ShivamDeveloperPortrait />}
                {isShruti && <ShrutiCreativePortrait />}

                <div className={`relative z-10 ${hasPortrait ? 'mt-4' : 'mt-16'}`}>
                  <h3 className="font-display text-3xl font-medium text-sand sm:text-4xl">
                    {member.name}
                  </h3>
                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-sand/15 pt-5">
                    {member.roles.map((role) => (
                      <li
                        key={role}
                        className="rounded-full border border-sand/20 bg-abyss/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-sand/85 transition-colors group-hover:border-sand/45"
                      >
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
