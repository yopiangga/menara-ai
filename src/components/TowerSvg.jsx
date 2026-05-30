// Ilustrasi menara berbasis SVG sebagai pengganti foto asli pada prototype.
// (Pada produksi, ini diganti dengan foto hasil upload tim survei.)

function SkyBg({ from = '#dbeafe', to = '#eff6ff' }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky-${from}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#sky-${from})`} />
      <circle cx="320" cy="70" r="34" fill="#fde68a" opacity="0.6" />
      <ellipse cx="90" cy="120" rx="55" ry="18" fill="#fff" opacity="0.7" />
      <ellipse cx="140" cy="135" rx="40" ry="14" fill="#fff" opacity="0.6" />
    </>
  )
}

// Menara SST (self-supporting / kaki empat)
function TowerA() {
  const lat = '#475569'
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <SkyBg from="#dbeafe" to="#eff6ff" />
      {/* tanah */}
      <rect y="460" width="400" height="40" fill="#86b97a" />
      {/* rangka menara */}
      <g stroke={lat} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M150 460 L185 70" />
        <path d="M250 460 L215 70" />
        {/* horizontal & diagonal bracing */}
        <path d="M150 460 L250 460" />
        <path d="M156 390 L244 390 M162 320 L238 320 M168 250 L232 250 M174 180 L226 180 M180 120 L220 120" />
        <path d="M150 460 L244 390 M250 460 L156 390 M156 390 L238 320 M244 390 L162 320 M162 320 L232 250 M238 320 L168 250 M168 250 L226 180 M232 250 L174 180" />
      </g>
      {/* puncak + lampu aviasi */}
      <line x1="200" y1="70" x2="200" y2="36" stroke={lat} strokeWidth="3" />
      <circle cx="200" cy="32" r="7" fill="#ef4444" />
      {/* antena RF (sektor) */}
      <g fill="#1e293b">
        <rect x="120" y="86" width="14" height="48" rx="3" />
        <rect x="266" y="86" width="14" height="48" rx="3" />
        <rect x="193" y="78" width="14" height="44" rx="3" />
      </g>
      {/* RRU */}
      <rect x="210" y="150" width="26" height="34" rx="4" fill="#334155" />
      <rect x="214" y="156" width="18" height="6" rx="2" fill="#64748b" />
      {/* feeder/kabel */}
      <path d="M205 120 C 268 160, 280 300, 286 460" stroke="#1f2937" strokeWidth="5" fill="none" opacity="0.8" />
      {/* karat (bercak) */}
      <g fill="#b45309" opacity="0.7">
        <circle cx="248" cy="300" r="9" />
        <circle cx="240" cy="312" r="6" />
        <circle cx="256" cy="296" r="5" />
      </g>
    </svg>
  )
}

// Menara Monopole (tiang tunggal)
function TowerB() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <SkyBg from="#e0f2fe" to="#f0f9ff" />
      <rect y="460" width="400" height="40" fill="#86b97a" />
      {/* tiang */}
      <rect x="186" y="60" width="28" height="400" rx="6" fill="#64748b" />
      <rect x="186" y="60" width="10" height="400" rx="6" fill="#94a3b8" opacity="0.6" />
      {/* puncak + lampu aviasi */}
      <line x1="200" y1="60" x2="200" y2="28" stroke="#475569" strokeWidth="3" />
      <circle cx="200" cy="24" r="7" fill="#ef4444" />
      {/* platform antena */}
      <g fill="#1e293b">
        <rect x="150" y="74" width="14" height="46" rx="3" />
        <rect x="236" y="74" width="14" height="46" rx="3" />
        <rect x="193" y="66" width="14" height="42" rx="3" />
      </g>
      {/* microwave dish */}
      <g>
        <ellipse cx="150" cy="180" rx="28" ry="30" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />
        <ellipse cx="150" cy="180" rx="16" ry="18" fill="#cbd5e1" />
      </g>
      {/* feeder */}
      <path d="M200 120 C 210 200, 208 340, 206 460" stroke="#1f2937" strokeWidth="4" fill="none" opacity="0.7" />
      {/* grounding */}
      <path d="M190 460 L180 480 M210 460 L220 480" stroke="#16a34a" strokeWidth="3" />
    </svg>
  )
}

export default function TowerSvg({ skema = 'tower-a' }) {
  return skema === 'tower-b' ? <TowerB /> : <TowerA />
}
