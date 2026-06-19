interface GremlinProps {
  className?: string
  width?: number
  height?: number
}

export default function GlitchGremlin({ className = '', width = 120, height = 120 }: GremlinProps) {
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
      {/* Glitch artifacts in background */}
      <rect x="5" y="18" width="8" height="3" fill="#2563EB" opacity="0.45" />
      <rect x="105" y="42" width="10" height="2" fill="#60a5fa" opacity="0.4" />
      <rect x="4" y="72" width="6" height="2" fill="#2563EB" opacity="0.35" />
      <rect x="108" y="80" width="7" height="2" fill="#3b82f6" opacity="0.35" />

      {/* Angular rectangular head */}
      <rect x="18" y="6" width="84" height="58" rx="5" fill="#1d4ed8" />

      {/* Left eyeglass frame (big, rectangular) */}
      <rect x="22" y="18" width="32" height="24" rx="2" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />

      {/* Pixelated left eye — 4x4 grid */}
      <rect x="23" y="19" width="7.5" height="5.5" fill="#1e40af" />
      <rect x="30.5" y="19" width="7.5" height="5.5" fill="#3b82f6" />
      <rect x="38" y="19" width="7.5" height="5.5" fill="#1e40af" />
      <rect x="45.5" y="19" width="7.5" height="5.5" fill="#2563EB" />
      <rect x="23" y="24.5" width="7.5" height="5.5" fill="#60a5fa" />
      <rect x="30.5" y="24.5" width="7.5" height="5.5" fill="white" />
      <rect x="38" y="24.5" width="7.5" height="5.5" fill="white" />
      <rect x="45.5" y="24.5" width="7.5" height="5.5" fill="#1e40af" />
      <rect x="23" y="30" width="7.5" height="5.5" fill="#1e40af" />
      <rect x="30.5" y="30" width="7.5" height="5.5" fill="white" />
      <rect x="38" y="30" width="7.5" height="5.5" fill="#0a0f1e" />
      <rect x="45.5" y="30" width="7.5" height="5.5" fill="#2563EB" />
      <rect x="23" y="35.5" width="7.5" height="5.5" fill="#2563EB" />
      <rect x="30.5" y="35.5" width="7.5" height="5.5" fill="#1e40af" />
      <rect x="38" y="35.5" width="7.5" height="5.5" fill="#3b82f6" />
      <rect x="45.5" y="35.5" width="7.5" height="5.5" fill="#60a5fa" />

      {/* Right eyeglass frame (smaller, suspicious squint) */}
      <rect x="66" y="22" width="26" height="16" rx="2" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
      {/* Squinting right pupil */}
      <rect x="70" y="26" width="14" height="8" rx="1" fill="#0a0f1e" />
      <rect x="72" y="28" width="4" height="4" fill="#60a5fa" opacity="0.7" />

      {/* Suspicious right eyebrow (angled) */}
      <path d="M 67 20 L 91 17" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />

      {/* Left eyebrow (raised) */}
      <path d="M 22 15 L 53 13" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />

      {/* Glasses bridge */}
      <line x1="54" y1="30" x2="66" y2="30" stroke="#93c5fd" strokeWidth="2" />

      {/* Circuit traces on glasses */}
      <path d="M 30 42 L 30 46 L 40 46 L 40 42" stroke="#60a5fa" strokeWidth="1" fill="none" />
      <path d="M 75 38 L 75 42 L 85 42" stroke="#60a5fa" strokeWidth="1" fill="none" />
      <circle cx="40" cy="46" r="1.5" fill="#93c5fd" />
      <circle cx="85" cy="42" r="1.5" fill="#93c5fd" />

      {/* Mouth — flat suspicious line with slight smirk */}
      <path d="M 32 57 L 55 59 L 72 55" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Body (rectangular, boxy) */}
      <rect x="24" y="68" width="72" height="44" rx="5" fill="#1d4ed8" />

      {/* Left arm holding laptop */}
      <path d="M 26 82 Q 10 84 6 96" stroke="#2563EB" strokeWidth="11" strokeLinecap="round" fill="none" />

      {/* Laptop body */}
      <rect x="-4" y="84" width="30" height="20" rx="2" fill="#0a0f1e" stroke="#2563EB" strokeWidth="1.5" />
      <rect x="-3" y="85" width="28" height="14" rx="1" fill="#1e3a8a" />
      {/* Screen lines */}
      <line x1="-1" y1="88" x2="23" y2="88" stroke="#60a5fa" strokeWidth="1" />
      <line x1="-1" y1="91" x2="18" y2="91" stroke="#3b82f6" strokeWidth="0.8" />
      <line x1="-1" y1="94" x2="21" y2="94" stroke="#2563EB" strokeWidth="0.8" />
      {/* Laptop base */}
      <rect x="-6" y="103" width="34" height="4" rx="2" fill="#0a0f1e" stroke="#2563EB" strokeWidth="1" />

      {/* Right arm */}
      <path d="M 94 80 Q 110 82 114 94" stroke="#2563EB" strokeWidth="11" strokeLinecap="round" fill="none" />

      {/* Legs */}
      <path d="M 44 110 L 40 120" stroke="#1d4ed8" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M 76 110 L 80 120" stroke="#1d4ed8" strokeWidth="11" strokeLinecap="round" fill="none" />

      {/* Pixel glitch corner artifacts */}
      <rect x="98" y="70" width="5" height="3" fill="#60a5fa" opacity="0.6" />
      <rect x="100" y="73" width="3" height="2" fill="#93c5fd" opacity="0.5" />
      <rect x="16" y="108" width="4" height="2" fill="#2563EB" opacity="0.5" />
    </svg>
  )
}
