// Preserves the exact Sea Shark Creative logo geometry across both light (sand) and dark (abyss/ocean) surfaces.
export default function Logo({ tone = 'ocean', className = '', imgClassName = '' }) {
  if (tone === 'sand') {
    return (
      <div className={`relative flex min-w-0 items-center justify-center ${className}`}>
        <div
          role="img"
          aria-label="Sea Shark Creative logo"
          className={`logo-sand-mask aspect-[2/1] w-full ${imgClassName}`}
        />
        <img
          src="/logo.png"
          alt="Sea Shark Creative logo"
          width="1774"
          height="887"
          className="sr-only"
        />
      </div>
    )
  }

  return (
    <div className={`flex min-w-0 items-center justify-center ${className}`}>
      <img
        src="/logo.png"
        alt="Sea Shark Creative logo"
        width="1774"
        height="887"
        className={`block h-auto w-full object-contain object-center ${imgClassName}`}
        decoding="async"
      />
    </div>
  )
}
