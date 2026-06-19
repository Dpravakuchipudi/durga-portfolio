'use client'

import { motion } from 'framer-motion'
import { Character } from '@/lib/characters'

const CHARACTER_CLOSINGS: Record<string, string> = {
  glitch:
    "If you're building AI in a regulated environment and need someone who speaks both architecture and compliance — she's ready.",
  zippy:
    "Startup or scale-up that ships fast and cares about impact? She has a track record in both. Let's go.",
  nerdo:
    "PhD programs, research labs, and health AI teams — she brings both rigor and implementation. The data speaks for itself.",
  chaos:
    "She contains multitudes. Hire her before someone else does. Or don't. She'll figure it out either way.",
}

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'dpkuchipiu@gmail.com',
    href: 'mailto:dpkuchipiu@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/durgapk',
    href: 'https://www.linkedin.com/in/durgapk/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/Dpravakuchipudi',
    href: 'https://github.com/Dpravakuchipudi',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
]

interface ContactTabProps {
  character: Character
}

export default function ContactTab({ character }: ContactTabProps) {
  return (
    <motion.div
      key="contact"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Closing line */}
      <div
        className="rounded-xl border p-5"
        style={{ borderColor: character.color + '44', background: character.colorLight + '10' }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: character.color }}>
          {character.name} says:
        </p>
        <p className="text-gray-200 leading-relaxed">{CHARACTER_CLOSINGS[character.id]}</p>
      </div>

      {/* Contact cards */}
      <div className="space-y-3">
        {CONTACT_LINKS.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-600 transition-all group"
          >
            <span className="text-gray-500 group-hover:text-white transition-colors">{link.icon}</span>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{link.label}</p>
              <p className="text-white font-medium">{link.value}</p>
            </div>
            <svg
              className="ml-auto text-gray-700 group-hover:text-gray-400 transition-colors"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10 6v2H5v11h11v-5h2v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6zm11-3v8l-3.528-3.536-5.643 5.65-1.414-1.414 5.642-5.65L13 3h8z" />
            </svg>
          </motion.a>
        ))}
      </div>
    </motion.div>
  )
}
