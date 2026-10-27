'use client';

// The 12 Days of Signal lighthouse: pops up, lights, sweeps its beam.
export default function Lighthouse({ small = false }: { small?: boolean }) {
  const size = small ? 70 : 96;
  return (
    <div className={`lh ${small ? 'small' : ''}`} style={{ width: size, height: size * 1.4 }} aria-hidden="true">
      <svg viewBox="0 0 100 140" width="100%" height="100%">
        <g className="beam">
          <polygon points="50,30 -60,0 -60,60" fill="url(#beamGrad)" />
          <polygon points="50,30 160,0 160,60" fill="url(#beamGrad2)" />
        </g>
        <defs>
          <linearGradient id="beamGrad" x1="1" x2="0"><stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></linearGradient>
          <linearGradient id="beamGrad2" x1="0" x2="1"><stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></linearGradient>
        </defs>
        {/* snowy cap */}
        <path d="M34 22 Q50 6 66 22 Z" fill="#C4423C" />
        <path d="M33 22 Q50 14 67 22 Q60 25 50 23 Q40 25 33 22 Z" fill="#fff" />
        {/* lamp room */}
        <rect x="38" y="22" width="24" height="16" rx="2" fill="#1B2B4B" />
        <rect className="lamp" x="41" y="25" width="18" height="10" rx="2" fill="#FFD66B" />
        <rect x="34" y="38" width="32" height="4" rx="1" fill="#1B2B4B" />
        {/* striped tower */}
        <path d="M38 42 L62 42 L68 122 L32 122 Z" fill="#F5F0EB" />
        <path d="M37 56 L63 56 L64.5 72 L35.5 72 Z" fill="#C4423C" />
        <path d="M34.6 88 L65.4 88 L66.8 104 L33.2 104 Z" fill="#C4423C" />
        <rect x="45" y="108" width="10" height="14" rx="5" fill="#1B2B4B" />
        {/* wreath */}
        <circle cx="50" cy="80" r="7" fill="none" stroke="#2D6A4F" strokeWidth="4" />
        <circle cx="50" cy="86" r="1.8" fill="#C4423C" />
        {/* snow base */}
        <path d="M18 124 Q50 114 82 124 L82 140 L18 140 Z" fill="#fff" />
      </svg>
      <style jsx>{`
        .lh { position: relative; flex: none; animation: rise .7s cubic-bezier(.2,1.5,.4,1) both; }
        .lh.small { animation-delay: .5s; }
        .lh :global(.beam) { transform-origin: 50px 30px; animation: sweep 2.4s ease-in-out .9s infinite; opacity: 0; }
        .lh :global(.lamp) { animation: glow 1.2s ease-in-out .7s infinite alternate; }
        @keyframes rise { from { transform: translateY(60%) scale(.6); opacity: 0 } }
        @keyframes sweep { 0% { opacity: 0; transform: rotate(-18deg) } 25% { opacity: 1 } 50% { transform: rotate(18deg) } 75% { opacity: 1 } 100% { opacity: 0; transform: rotate(-18deg) } }
        @keyframes glow { from { fill: #FFD66B } to { fill: #FFF6D0 } }
        @media (prefers-reduced-motion: reduce) { .lh, .lh :global(.beam), .lh :global(.lamp) { animation: none; opacity: 1; } }
      `}</style>
    </div>
  );
}
