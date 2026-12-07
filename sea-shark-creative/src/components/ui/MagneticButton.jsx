import { useRef } from 'react'
import gsap from 'gsap'

const variants = {
  primary:
    'bg-sand text-abyss hover:bg-white border border-sand shadow-[0_10px_35px_rgba(245,232,214,0.16)]',
  secondary:
    'border border-sand/35 bg-abyss/50 text-sand backdrop-blur-md hover:border-sand hover:bg-sand hover:text-abyss',
  ocean:
    'bg-ocean text-sand border border-ocean hover:bg-abyss hover:border-abyss',
  'ocean-outline':
    'border border-ocean/40 text-ocean hover:bg-ocean hover:text-sand hover:border-ocean',
}

export default function MagneticButton({
  href,
  onClick,
  variant = 'primary',
  cursorLabel = 'OPEN',
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24
    gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: 'power3.out' })
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' })
  }

  const classes = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`

  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorLabel}
      className={classes}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </Tag>
  )
}
