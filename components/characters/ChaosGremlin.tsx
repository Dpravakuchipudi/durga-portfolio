interface GremlinProps {
  className?: string
  width?: number
  height?: number
}

export default function ChaosGremlin({ className = '', width = 120, height = 120 }: GremlinProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Orbiting satellite (top right) */}
      <g transform="translate(88, 12)">
        <rect x="-4" y="-3" width="8" height="6" rx="1" fill="#a855f7" />
        <rect x="-10" y="-1" width="6" height="2" rx="0.5" fill="#c4b5fd" />
        <rect x="4" y="-1" width="6" height="2" rx="0.5" fill="#c4b5fd" />
        <circle cx="0" cy="0" r="1.5" fill="#e9d5ff" />
      </g>

      {/* Orbiting ghee jar (bottom right) */}
      <g transform="translate(104, 62)">
        <ellipse cx="0" cy="4" rx="6" ry="5" fill="#fbbf24" />
        <rect x="-5" y="-2" width="10" height="7" rx="1" fill="#fde68a" />
        <rect x="-4" y="-4" width="8" height="3" rx="1" fill="#f59e0b" />
        <rect x="-3" y="-1" width="6" height="1" fill="#fbbf24" opacity="0.6" />
      </g>

      {/* Orbiting SQL table (top left) */}
      <g transform="translate(14, 22)">
        <rect x="-10" y="-8" width="20" height="16" rx="1" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1.2" />
        <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#a78bfa" strokeWidth="0.8" />
        <line x1="-3" y1="-8" x2="-3" y2="8" stroke="#a78bfa" strokeWidth="0.8" />
        <line x1="3" y1="-8" x2="3" y2="8" stroke="#a78bfa" strokeWidth="0.8" />
        <rect x="-9" y="-7" width="6" height="4" fill="#7c3aed" opacity="0.6" />
        <rect x="-2" y="-7" width="5" height="4" fill="#9333ea" opacity="0.4" />
      </g>

      {/* Asymmetric body (irregular polygon — not centered) */}
      <path
        d="M 42 58 Q 30 52 28 68 Q 26 84 34 96 Q 42 108 60 110 Q 78 112 88 100 Q 98 88 92 74 Q 88 60 76 56 Q 64 52 58 54 Z"
        fill="#9333ea"
      />

      {/* Swirling vortex belly (spiral) */}
      <path
        d="M 60 82 Q 66 76 64 70 Q 62 64 56 66 Q 50 68 52 76 Q 54 84 62 86 Q 70 88 72 80 Q 74 72 68 66"
        stroke="#e9d5ff"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="60" cy="82" r="3" fill="#c084fc" opacity="0.7" />
      {/* Vortex center dot */}
      <circle cx="62" cy="77" r="1.5" fill="white" opacity="0.8" />

      {/* Head (slightly off-center, asymmetric) */}
      <ellipse cx="56" cy="34" rx="26" ry="23" fill="#9333ea" />

      {/* Left eye (bigger) */}
      <ellipse cx="46" cy="30" rx="8" ry="9" fill="white" />
      <circle cx="47" cy="31" r="5.5" fill="#1a0a2e" />
      <circle cx="49" cy="29" r="1.8" fill="white" />

      {/* Right eye (smaller — asymmetric) */}
      <ellipse cx="66" cy="32" rx="6" ry="7" fill="white" />
      <circle cx="67" cy="33" r="4" fill="#1a0a2e" />
      <circle cx="69" cy="31" r="1.4" fill="white" />

      {/* Wide unbothered smile (one side higher — asymmetric) */}
      <path
        d="M 40 46 Q 56 58 74 44"
        stroke="#1a0a2e"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Long left arm (drooping down) */}
      <path
        d="M 32 70 Q 20 88 14 106 Q 12 112 18 114"
        stroke="#7e22ce"
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left hand */}
      <circle cx="18" cy="116" r="8" fill="#a855f7" />

      {/* Short right arm (raised up) */}
      <path
        d="M 86 68 Q 100 60 106 52"
        stroke="#7e22ce"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right hand (smaller) */}
      <circle cx="107" cy="50" r="6" fill="#a855f7" />

      {/* Legs */}
      <path
        d="M 46 108 L 40 120"
        stroke="#6b21a8"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 70 110 L 76 120"
        stroke="#6b21a8"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* Random floating shapes (chaotic energy) */}
      <polygon points="100,18 104,22 100,26 96,22" fill="#c084fc" opacity="0.5" />
      <rect x="8" y="80" width="6" height="6" rx="1" fill="#a855f7" opacity="0.4" transform="rotate(15 11 83)" />
      <circle cx="110" cy="86" r="3" fill="#e9d5ff" opacity="0.5" />
    </svg>
  )
}
