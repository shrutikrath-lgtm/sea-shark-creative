/**
 * 3D-styled Professional Mirrorless Camera, Cinema Video Camera,
 * and Authentic Official Adobe Premiere Pro (Pr) & Adobe After Effects (Ae) SVG marks.
 */
function MirrorlessCameraIcon() {
  return (
    <svg viewBox="0 0 128 128" className="h-full w-full" aria-label="Professional Mirrorless Camera">
      <defs>
        <linearGradient id="camMetal" x1="16" y1="24" x2="112" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B4E73" />
          <stop offset="45%" stopColor="#162544" />
          <stop offset="100%" stopColor="#091124" />
        </linearGradient>
        <linearGradient id="camTrim" x1="18" y1="24" x2="110" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E8D6" />
          <stop offset="55%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <radialGradient id="camLens" cx="40%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="45%" stopColor="#1D4ED8" />
          <stop offset="85%" stopColor="#050D1D" />
          <stop offset="100%" stopColor="#F5E8D6" stopOpacity="0.65" />
        </radialGradient>
      </defs>
      {/* Top pentaprism & dials */}
      <path d="M44 36 L50 24 H78 L84 36 Z" fill="url(#camMetal)" stroke="url(#camTrim)" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="26" y="30" width="14" height="7" rx="2" fill="url(#camTrim)" />
      <rect x="90" y="31" width="10" height="6" rx="2" fill="#F5E8D6" />
      {/* Camera Body */}
      <rect x="16" y="36" width="96" height="64" rx="12" fill="url(#camMetal)" stroke="url(#camTrim)" strokeWidth="2.5" />
      {/* Grip shadow & metallic accent */}
      <rect x="22" y="44" width="14" height="48" rx="5" fill="#060D1D" fillOpacity="0.7" />
      {/* Coated Multi-Ring Optical Lens */}
      <circle cx="67" cy="68" r="24" fill="#070E20" stroke="url(#camTrim)" strokeWidth="3.5" />
      <circle cx="67" cy="68" r="18" fill="url(#camLens)" stroke="#93C5FD" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="67" cy="68" r="8" fill="#040A18" fillOpacity="0.75" />
      <ellipse cx="61" cy="61" rx="4.5" ry="2.5" transform="rotate(-30 61 61)" fill="#FFFFFF" fillOpacity="0.65" />
    </svg>
  )
}

function CinemaVideoCameraIcon() {
  return (
    <svg viewBox="0 0 128 128" className="h-full w-full" aria-label="Professional Video Camera">
      <defs>
        <linearGradient id="vidBody" x1="16" y1="30" x2="104" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#35496E" />
          <stop offset="50%" stopColor="#142342" />
          <stop offset="100%" stopColor="#081022" />
        </linearGradient>
        <linearGradient id="vidSilver" x1="16" y1="24" x2="112" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E8D6" />
          <stop offset="55%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <radialGradient id="vidGlass" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#050D1D" />
        </radialGradient>
      </defs>
      {/* Top Cinema Handle */}
      <path d="M36 40 L42 26 H76 L80 40" stroke="url(#vidSilver)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Camera Chassis */}
      <rect x="24" y="40" width="60" height="48" rx="9" fill="url(#vidBody)" stroke="url(#vidSilver)" strokeWidth="2.5" />
      {/* Recording indicator & side controls */}
      <circle cx="38" cy="54" r="3.5" fill="#F5E8D6" />
      <rect x="34" y="65" width="26" height="14" rx="3" fill="#060D1D" stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1.5" />
      {/* Matte Box & Cinema Lens */}
      <path d="M84 48 L110 40 V88 L84 80 Z" fill="url(#vidBody)" stroke="url(#vidSilver)" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="107" cy="64" rx="5.5" ry="18" fill="url(#vidGlass)" stroke="#F5E8D6" strokeOpacity="0.6" strokeWidth="1.5" />
      {/* Baseplate */}
      <rect x="36" y="88" width="34" height="8" rx="3" fill="url(#vidSilver)" />
    </svg>
  )
}

function PremiereProLogo() {
  return (
    <svg viewBox="0 0 240 234" className="h-full w-full" aria-label="Adobe Premiere Pro">
      <rect width="240" height="234" rx="42.5" fill="#00005B" />
      <path
        d="M57 164.1V61.2c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.2 0 15 1 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3-4 5.6-9.6 9.8-16.1 12.2-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1-1-.1-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4H58.2c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7v33.6c1.4.1 2.7.2 3.9.2h5.3c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.8 8.2-5.3 2.1-2.5 3.1-5.9 3.1-10.3.1-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-2-.1-3.4 0-4.1.1zm71.6 10.1h17.4c1 0 1.8.7 2.1 1.6.3.8.5 1.6.6 2.5.2 1 .4 2.1.5 3.1.1 1.1.2 2.3.2 3.6 3-3.5 6.6-6.4 10.7-8.6 4.6-2.5 9.8-3.8 15-3.8.7-.1 1.3.4 1.4 1.1v19.5c0 .8-.5 1.1-1.6 1.1-3.6-.1-7.2.2-10.7 1-2.9.6-5.7 1.5-8.4 2.7-1.9.9-3.6 2.2-4.9 3.9v51c0 1-.4 1.4-1.3 1.4h-19.7c-.8.1-1.5-.4-1.6-1.2V107c0-2.4 0-4.9-.1-7.5s-.1-5.2-.2-7.8c0-2.6-.1-5-.3-7.2-.1-.5.2-.9.6-1.1z"
        fill="#9999FF"
      />
    </svg>
  )
}

function AfterEffectsLogo() {
  return (
    <svg viewBox="0 0 240 234" className="h-full w-full" aria-label="Adobe After Effects">
      <rect width="240" height="234" rx="42.5" fill="#00005B" />
      <path
        d="M99.8 140.4H62.6L55 163.9c-.2.9-1 1.5-1.9 1.4H34.3c-1.1 0-1.4-.6-1.1-1.8l32.2-92.7c.3-1 .6-2.1 1-3.3.4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h25.4c.8 0 1.2.3 1.3.8l36.5 103c.3 1.1 0 1.6-1 1.6h-20.9c-.7.1-1.4-.4-1.6-1.1l-7.7-23.8zm-31.4-20.3h25.4c-.6-2.1-1.4-4.6-2.2-7.2-.9-2.7-1.8-5.6-2.7-8.6-.9-3-1.9-6.1-2.8-9.1-.9-3-1.8-5.8-2.6-8.4-.7-2.6-1.4-4.9-2-6.9h-.2c-.9 3.9-2 7.8-3.3 11.7-1.5 4.8-3 9.7-4.5 14.7-1.4 4.9-2.8 9.6-4.1 13.8zm92.2-6c3.8-.1 7.6-.4 11.3-1.1 2.4-.4 4.7-1.3 6.6-2.8 1.5-1.2 2.4-3.1 2.3-5 0-1.5-.6-2.9-1.6-4-1.4-1.4-3.1-2.5-5-3-2.6-.9-5.3-1.3-8.1-1.3-4.6-.1-9.1 1.3-12.8 4-3.4 2.7-5.8 6.4-6.9 10.6h18.2zm-18.7 16c.5 4.4 2 8.7 4.4 12.4 2.3 3.2 5.4 5.7 9 7.2 4.3 1.8 9 2.6 13.7 2.5 3.6 0 7.2-.4 10.7-1.1 3.3-.6 6.4-1.5 9.5-2.7.6-.4 1.1-.1 1.1.8v14.8c0 .4-.1.8-.3 1.1-.2.3-.6.5-1 .7-3.4 1.4-7 2.4-10.7 3-4.8.8-9.7 1.2-14.5 1.1-8 0-14.6-1.2-19.9-3.6-5.2-2.2-9.7-5.6-13.4-9.8-3.5-4.1-6.2-8.9-7.9-14.1-1.7-5.3-2.6-10.9-2.5-16.5 0-6 .9-11.9 2.7-17.6 1.8-5.4 4.6-10.4 8.3-14.7 3.7-4.2 8.3-7.6 13.4-9.9 5.5-2.4 11.4-3.6 17.4-3.6 5.5-.1 10.9 1 15.9 3.3 4.4 1.9 8.3 4.8 11.5 8.4 3 3.4 5.3 7.4 6.8 11.7 1.4 4.1 2.2 8.3 2.2 12.6 0 2.7-.1 5.1-.2 7.2-.1 1.6-.2 2.9-.3 4-.1.7-.7 1.2-1.4 1.2-.5 0-1.6.1-3.3.2-1.7.1-3.8.2-6.4.4-2.6.2-5.4.3-8.6.4-3.2.1-6.5.2-10 .2h-22.2z"
        fill="#9999FF"
      />
    </svg>
  )
}

const FLOATING_TOOLS = [
  {
    id: 'mirrorless-camera',
    name: 'Professional DSLR / Mirrorless Camera',
    Logo: MirrorlessCameraIcon,
    posClass: 'left-0 top-2 sm:left-1 md:left-0 lg:left-2',
    glow: 'rgba(245, 232, 214, 0.24)',
    anim: 'mehul-float-a',
  },
  {
    id: 'video-camera',
    name: 'Professional Filmmaking Camera',
    Logo: CinemaVideoCameraIcon,
    posClass: 'right-0 top-2 sm:right-1 md:right-0 lg:right-2',
    glow: 'rgba(56, 189, 248, 0.28)',
    anim: 'mehul-float-b',
  },
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    Logo: PremiereProLogo,
    posClass: 'left-0 bottom-5 sm:left-1 md:left-0 lg:left-2',
    glow: 'rgba(153, 153, 255, 0.3)',
    anim: 'mehul-float-c',
  },
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    Logo: AfterEffectsLogo,
    posClass: 'right-0 bottom-5 sm:right-1 md:right-0 lg:right-2',
    glow: 'rgba(153, 153, 255, 0.3)',
    anim: 'mehul-float-d',
  },
]

export default function MehulVideographerPortrait() {
  return (
    <div className="relative mx-auto mt-3 flex h-64 w-full max-w-[330px] items-end justify-center sm:h-72 md:h-60 lg:h-72">
      {/* Soft studio radial blue depth spotlight matching Shruti's profile */}
      <div
        className="pointer-events-none absolute inset-x-6 bottom-4 top-2 rounded-full opacity-75 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(36, 98, 210, 0.36) 0%, rgba(11, 45, 112, 0.16) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle orbital halo ring framing the portrait */}
      <div
        className="pointer-events-none absolute bottom-5 h-44 w-44 rounded-full border border-sand/10 sm:h-48 sm:w-48 md:h-40 md:w-40 lg:h-52 lg:w-52"
        aria-hidden="true"
      />

      {/* Exact portrait cutout of Shrimali Mehul — uncropped, unretouched */}
      <div className="relative z-10 flex h-full w-48 items-end justify-center sm:w-52 md:w-44 lg:w-56">
        <img
          src="/team/shrimali-mehul.png"
          alt="Shrimali Mehul — Videographer, Video Editor and Social Media"
          width="768"
          height="1024"
          loading="lazy"
          decoding="async"
          className="h-full w-auto max-w-none select-none object-contain object-bottom drop-shadow-[0_18px_28px_rgba(4,11,26,0.75)]"
        />
        {/* Gentle bottom blend integrating cleanly above his name */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#050E22] via-[#050E22]/55 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* 4 Orbiting Filmmaking & Adobe Editing Icons */}
      {FLOATING_TOOLS.map(({ id, name, Logo, posClass, glow, anim }) => (
        <div
          key={id}
          title={name}
          className={`absolute z-20 ${posClass} ${anim} motion-reduce:animate-none`}
        >
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#08152F]/75 p-1.5 backdrop-blur-md transition-all duration-300 group-hover:scale-105 hover:!scale-115 md:h-9 md:w-9 md:rounded-xl md:p-1 lg:h-12 lg:w-12 lg:rounded-2xl lg:p-1.5"
            style={{
              boxShadow: `0 12px 26px rgba(0, 0, 0, 0.55), 0 0 22px ${glow}`,
            }}
          >
            <Logo />
          </div>
        </div>
      ))}

      <style>{`
        @keyframes mehulFloatA {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(-4deg); }
          50% { transform: translate3d(0, -7px, 0) rotate(2deg); }
        }
        @keyframes mehulFloatB {
          0%, 100% { transform: translate3d(0, -4px, 0) rotate(5deg); }
          50% { transform: translate3d(0, 5px, 0) rotate(-2deg); }
        }
        @keyframes mehulFloatC {
          0%, 100% { transform: translate3d(0, 3px, 0) rotate(4deg); }
          50% { transform: translate3d(0, -6px, 0) rotate(-3deg); }
        }
        @keyframes mehulFloatD {
          0%, 100% { transform: translate3d(0, -3px, 0) rotate(-5deg); }
          50% { transform: translate3d(0, 6px, 0) rotate(3deg); }
        }
        .mehul-float-a { animation: mehulFloatA 4.5s ease-in-out infinite; }
        .mehul-float-b { animation: mehulFloatB 5.1s ease-in-out infinite; }
        .mehul-float-c { animation: mehulFloatC 5.6s ease-in-out infinite; }
        .mehul-float-d { animation: mehulFloatD 4.8s ease-in-out infinite; }
      `}</style>
    </div>
  )
}
