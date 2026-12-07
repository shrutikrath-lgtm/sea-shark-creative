const tones = {
  abyss: 'bg-abyss/80 text-sand',
  deep: 'bg-deep/80 text-sand',
  ocean: 'bg-ocean/90 text-sand',
  sand: 'bg-sand text-charcoal',
}

export default function Section({ id, tone = 'abyss', className = '', children }) {
  return (
    <section
      id={id}
      className={`relative z-[2] overflow-x-clip py-24 sm:py-32 lg:py-36 ${tones[tone] || tones.abyss} ${className}`}
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  )
}
