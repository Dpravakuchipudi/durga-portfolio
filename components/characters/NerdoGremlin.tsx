interface GremlinProps {
  className?: string
  width?: number
  height?: number
}

export default function NerdoGremlin({ className = '', width = 120, height = 120 }: GremlinProps) {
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
      {/* Tall thin body (lab coat) */}
      <rect x="38" y="68" width="44" height="50" rx="4" fill="#15803d" />
      {/* Lab coat white overlay */}
      <rect x="42" y="70" width="16" height="46" rx="2" fill="#f0fdf4" opacity="0.9" />
      <rect x="62" y="70" width="16" height="46" rx="2" fill="#f0fdf4" opacity="0.9" />
      {/* Collar / lapels */}
      <path d="M 54 70 L 60 82 L 66 70" stroke="#dcfce7" strokeWidth="1.5" fill="none" />

      {/* Neck */}
      <rect x="53" y="62" width="14" height="10" rx="2" fill="#16a34a" />

      {/* Large oval head (oversized) */}
      <ellipse cx="60" cy="38" rx="30" ry="28" fill="#16a34a" />

      {/* Round glasses — left lens */}
      <circle cx="48" cy="36" r="10" fill="white" stroke="#14532d" strokeWidth="2" />
      <circle cx="48" cy="36" r="7" fill="#dcfce7" />
      <circle cx="48" cy="36" r="4.5" fill="#0a0f0c" />
      <circle cx="50" cy="34" r="1.5" fill="white" />

      {/* Round glasses — right lens */}
      <circle cx="72" cy="36" r="10" fill="white" stroke="#14532d" strokeWidth="2" />
      <circle cx="72" cy="36" r="7" fill="#dcfce7" />
      <circle cx="72" cy="36" r="4.5" fill="#0a0f0c" />
      <circle cx="74" cy="34" r="1.5" fill="white" />

      {/* Glasses bridge */}
      <line x1="58" y1="36" x2="62" y2="36" stroke="#14532d" strokeWidth="2" />

      {/* Eyebrows raised high */}
      <path d="M 39 24 L 57 22" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 63 22 L 81 24" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" />

      {/* Serious mouth (straight line, slight frown of concentration) */}
      <path d="M 50 55 Q 60 52 70 55" stroke="#14532d" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Stack of books on left arm */}
      <path d="M 38 82 Q 22 78 14 72" stroke="#15803d" strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* Book 1 (bottom) */}
      <rect x="4" y="58" width="24" height="9" rx="1.5" fill="#7c3aed" />
      <line x1="6" y1="60" x2="26" y2="60" stroke="#a78bfa" strokeWidth="0.8" />
      <line x1="6" y1="62" x2="26" y2="62" stroke="#a78bfa" strokeWidth="0.5" />
      {/* Book 2 */}
      <rect x="5" y="50" width="22" height="9" rx="1.5" fill="#dc2626" />
      <line x1="7" y1="52" x2="25" y2="52" stroke="#fca5a5" strokeWidth="0.8" />
      {/* Book 3 (top) */}
      <rect x="6" y="43" width="20" height="8" rx="1.5" fill="#ca8a04" />
      <line x1="8" y1="45" x2="24" y2="45" stroke="#fef08a" strokeWidth="0.8" />
      {/* Book 4 (tippy top) */}
      <rect x="8" y="37" width="14" height="7" rx="1.5" fill="#0891b2" />

      {/* Right arm with beaker */}
      <path d="M 82 82 Q 98 78 104 70" stroke="#15803d" strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* Beaker shape */}
      <path d="M 100 55 L 97 72 Q 97 76 101 76 L 113 76 Q 117 76 117 72 L 114 55 Z" fill="#bbf7d0" stroke="#14532d" strokeWidth="1.5" />
      {/* Beaker liquid */}
      <path d="M 98 68 L 97 72 Q 97 76 101 76 L 113 76 Q 117 76 117 72 L 116 68 Z" fill="#4ade80" opacity="0.8" />
      {/* Beaker neck */}
      <rect x="103" y="48" width="8" height="8" rx="1" fill="#bbf7d0" stroke="#14532d" strokeWidth="1.5" />
      {/* Beaker bubbles */}
      <circle cx="104" cy="64" r="1.5" fill="white" opacity="0.7" />
      <circle cx="110" cy="60" r="1" fill="white" opacity="0.6" />

      {/* Legs */}
      <path d="M 48 117 L 44 120" stroke="#14532d" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M 72 117 L 76 120" stroke="#14532d" strokeWidth="11" strokeLinecap="round" fill="none" />

      {/* Small thought dots (deeply thinking) */}
      <circle cx="90" cy="14" r="2" fill="#4ade80" opacity="0.6" />
      <circle cx="96" cy="10" r="3" fill="#4ade80" opacity="0.5" />
      <circle cx="103" cy="6" r="4" fill="#16a34a" opacity="0.4" />
    </svg>
  )
}
