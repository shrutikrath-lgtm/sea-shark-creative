import { motion, useReducedMotion } from 'framer-motion'

// Masked clip-path / gentle rise reveal. Respects prefers-reduced-motion automatically.
export default function Reveal({
  children,
  delay = 0,
  variant = 'rise',
  className = '',
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  const variants = {
    rise: {
      initial: { opacity: 0, y: 26 },
      whileInView: { opacity: 1, y: 0 },
    },
    clip: {
      initial: { opacity: 0, clipPath: 'inset(0 0 18% 0)', y: 20 },
      whileInView: { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 },
    },
  }

  const chosen = variants[variant] || variants.rise

  return (
    <motion.div
      className={className}
      initial={chosen.initial}
      whileInView={chosen.whileInView}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
