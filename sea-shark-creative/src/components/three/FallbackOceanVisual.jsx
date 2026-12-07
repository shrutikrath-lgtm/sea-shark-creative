export default function FallbackOceanVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-abyss-gradient" aria-hidden="true">
      <div className="absolute -top-24 left-1/4 h-[65vh] w-[42vw] rotate-12 bg-gradient-to-b from-cobalt/25 via-ocean/10 to-transparent blur-3xl" />
      <div className="absolute -top-20 right-1/4 h-[55vh] w-[30vw] -rotate-12 bg-gradient-to-b from-sand/10 via-cobalt/15 to-transparent blur-3xl" />
      <div
        className="logo-sand-mask absolute right-[-8%] top-1/2 h-[55vh] w-[70vw] -translate-y-1/2 opacity-[0.07]"
      />
    </div>
  )
}
