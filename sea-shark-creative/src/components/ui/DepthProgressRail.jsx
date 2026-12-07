import { useEffect, useState } from 'react'

const milestones = [
  { id: 'top', label: 'Surface' },
  { id: 'about', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'deliverables', label: 'Craft' },
  { id: 'workflow', label: 'Process' },
  { id: 'why', label: 'Ethos' },
  { id: 'team', label: 'Crew' },
  { id: 'contact', label: 'Contact' },
]

export default function DepthProgressRail({ visible }) {
  const [activeId, setActiveId] = useState('top')
  const [progress, setProgress] = useState(0)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      setProgress(ratio)
      setPastHero(y > 260)

      const viewportFocus = window.innerHeight * 0.42
      let current = 'top'
      for (let i = 0; i < milestones.length; i++) {
        const el = document.getElementById(milestones[i].id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= viewportFocus) {
            current = milestones[i].id
          }
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <aside
      aria-label="Page depth indicator"
      className={`pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end transition-all duration-500 2xl:flex ${
        pastHero ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
      }`}
    >
      <div className="pointer-events-auto flex flex-col items-end gap-2 rounded-full border border-sand/15 bg-abyss/70 px-2 py-3 backdrop-blur-md">
        {milestones.map((m) => {
          const isActive = m.id === activeId
          return (
            <a
              key={m.id}
              href={`#${m.id}`}
              aria-label={`Jump to ${m.label}`}
              title={m.label}
              className="group flex items-center gap-2 py-0.5"
            >
              <span className="translate-x-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-sand opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                {m.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-1.5 bg-sand shadow-[0_0_10px_rgba(245,232,214,0.65)]'
                    : 'h-1.5 w-1.5 bg-sand/30 group-hover:bg-sand/70'
                }`}
              />
            </a>
          )
        })}
        <div className="mt-1 h-10 w-0.5 overflow-hidden rounded-full bg-sand/15">
          <div
            className="w-full origin-top bg-sand transition-transform duration-150"
            style={{ height: '100%', transform: `scaleY(${Math.max(0.08, progress)})` }}
          />
        </div>
      </div>
    </aside>
  )
}
