interface GremlinProps {
  className?: string
  width?: number
  height?: number
}

export default function BootGremlin({ className = '', width = 120, height = 120 }: GremlinProps) {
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
      {/* Horns */}
      <polygon points="44,4 37,26 53,26" fill="#6d28d9" />
      <polygon points="76,4 67,26 83,26" fill="#6d28d9" />

      {/* Head */}
      <ellipse cx="60" cy="42" rx="27" ry="25" fill="#7c3aed" />

      {/* Left eye */}
      <ellipse cx="50" cy="38" rx="7.5" ry="8.5" fill="white" />
      <circle cx="51" cy="39" r="5" fill="#1e1b4b" />
      <circle cx="53" cy="37" r="1.8" fill="white" />

      {/* Right eye */}
      <ellipse cx="70" cy="38" rx="7.5" ry="8.5" fill="white" />
      <circle cx="71" cy="39" r="5" fill="#1e1b4b" />
      <circle cx="73" cy="37" r="1.8" fill="white" />

      {/* Smile */}
      <path
        d="M 48 53 Q 60 63 72 53"
        stroke="#1e1b4b"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Blush */}
      <ellipse cx="40" cy="50" rx="6" ry="4" fill="#c4b5fd" opacity="0.55" />
      <ellipse cx="80" cy="50" rx="6" ry="4" fill="#c4b5fd" opacity="0.55" />

      {/* Body */}
      <ellipse cx="60" cy="95" rx="24" ry="27" fill="#7c3aed" />

      {/* Left arm waving */}
      <path
        d="M 37 82 Q 18 68 10 54"
        stroke="#8b5cf6"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {/* Wave hand */}
      <circle cx="10" cy="52" r="8" fill="#a78bfa" />

      {/* Right arm */}
      <path
        d="M 83 84 Q 100 90 107 100"
        stroke="#8b5cf6"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* Legs */}
      <path
        d="M 48 119 L 43 120"
        stroke="#6d28d9"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 72 119 L 77 120"
        stroke="#6d28d9"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />

      {/* Little sparkles */}
      <circle cx="96" cy="22" r="2" fill="#a78bfa" opacity="0.7" />
      <circle cx="100" cy="30" r="1.2" fill="#c4b5fd" opacity="0.6" />
      <circle cx="20" cy="30" r="1.5" fill="#a78bfa" opacity="0.6" />
    </svg>
  )
}
