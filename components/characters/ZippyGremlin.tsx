interface GremlinProps {
  className?: string
  width?: number
  height?: number
}

export default function ZippyGremlin({ className = '', width = 120, height = 120 }: GremlinProps) {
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
      {/* Speed lines (left side trailing behind) */}
      <line x1="2" y1="42" x2="24" y2="42" stroke="#fed7aa" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="6" y1="52" x2="22" y2="52" stroke="#fdba74" strokeWidth="2" strokeLinecap="round" />
      <line x1="2" y1="62" x2="20" y2="62" stroke="#fed7aa" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="8" y1="72" x2="22" y2="72" stroke="#fdba74" strokeWidth="1.5" strokeLinecap="round" />

      {/* Stars / sparks */}
      <path d="M 100 14 L 102 18 L 106 18 L 103 21 L 104 25 L 100 23 L 96 25 L 97 21 L 94 18 L 98 18 Z" fill="#fed7aa" />
      <circle cx="110" cy="35" r="2.5" fill="#fb923c" />
      <circle cx="108" cy="45" r="1.5" fill="#fed7aa" />
      <circle cx="112" cy="28" r="1.5" fill="#fdba74" />

      {/* Very chubby round body (central mass) */}
      <ellipse cx="62" cy="68" rx="36" ry="38" fill="#ea580c" />

      {/* Head on top (merged with body, same color — Kirby-like) */}
      <ellipse cx="58" cy="40" rx="28" ry="24" fill="#ea580c" />

      {/* Left eye (wide open, excited) */}
      <ellipse cx="47" cy="34" rx="9" ry="10" fill="white" />
      <circle cx="48" cy="35" r="6" fill="#431407" />
      <circle cx="50" cy="33" r="2.2" fill="white" />

      {/* Right eye (same, excited) */}
      <ellipse cx="69" cy="34" rx="9" ry="10" fill="white" />
      <circle cx="70" cy="35" r="6" fill="#431407" />
      <circle cx="72" cy="33" r="2.2" fill="white" />

      {/* HUGE grin with teeth */}
      <path d="M 40 52 Q 58 68 76 52" fill="#431407" />
      {/* Teeth */}
      <rect x="43" y="53" width="7" height="6" rx="1" fill="white" />
      <rect x="51" y="55" width="7" height="6" rx="1" fill="white" />
      <rect x="59" y="55" width="7" height="6" rx="1" fill="white" />
      <rect x="67" y="53" width="7" height="6" rx="1" fill="white" />

      {/* Left arm (forward in running pose) */}
      <path d="M 28 62 Q 16 52 10 40" stroke="#c2410c" strokeWidth="13" strokeLinecap="round" fill="none" />
      <ellipse cx="9" cy="37" rx="8" ry="6" fill="#fb923c" />

      {/* Right arm (back in running pose) */}
      <path d="M 95 70 Q 112 72 116 82" stroke="#c2410c" strokeWidth="13" strokeLinecap="round" fill="none" />

      {/* Left leg (forward, bent) */}
      <path d="M 48 103 Q 38 112 30 118" stroke="#c2410c" strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* Left rocket foot */}
      <ellipse cx="28" cy="119" rx="7" ry="5" fill="#fb923c" />
      <path d="M 22 120 L 18 120 L 22 116" fill="#fde68a" />
      <path d="M 34 120 L 38 120 L 34 116" fill="#fde68a" />

      {/* Right leg (back) */}
      <path d="M 74 105 Q 86 110 92 116" stroke="#c2410c" strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* Right rocket foot */}
      <ellipse cx="94" cy="117" rx="7" ry="5" fill="#fb923c" />
      <path d="M 88 118 L 84 118 L 88 114" fill="#fde68a" />
      <path d="M 100 118 L 104 118 L 100 114" fill="#fde68a" />

      {/* Rocket flames (thrust upward from feet) */}
      <path d="M 25 122 Q 28 130 25 135 Q 28 130 31 135 Q 28 128 31 122" fill="#fbbf24" opacity="0.8" />
      <path d="M 91 120 Q 94 128 91 133 Q 94 128 97 133 Q 94 126 97 120" fill="#fbbf24" opacity="0.8" />
    </svg>
  )
}
