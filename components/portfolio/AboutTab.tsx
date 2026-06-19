'use client'

import { motion } from 'framer-motion'
import { Character } from '@/lib/characters'

const STAT_CARDS = [
  { label: '5+ AI systems shipped', icon: '🚀', desc: 'in production environments' },
  { label: '3+ hackathons', icon: '⚡', desc: 'research & competition wins' },
  { label: 'HIPAA prod env', icon: '🏥', desc: 'healthcare AI @ JPCHC' },
]

const CHARACTER_QUOTES: Record<string, string> = {
  glitch:
    "She ships production AI in regulated healthcare. Not demos — deployed MCP pipelines querying Epic Clarity SQL under HIPAA. That's the difference.",
  zippy:
    "AskJane is live. ElectionPulse ran on AWS during the actual election. Brain Tumor model is deployed. She doesn't POC — she ships.",
  nerdo:
    "GPA 3.9. MARLA Lab geospatial research. XAI comparative framework. NASA EVA network analysis. The methodological rigor is consistent across every project.",
  chaos:
    "She recovered a GoTo Connect analytics pipeline FROM CACHED POWER BI EXPORTS, built AR apps for her thesis, fine-tuned LLaMA-2, ran 5Ks, and makes ghee. She's not a niche hire.",
}

interface AboutTabProps {
  character: Character
}

export default function AboutTab({ character }: AboutTabProps) {
  return (
    <motion.div
      key="about"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Name + title */}
      <div>
        <h2 className="text-3xl font-bold text-white">Durga Pravallika Kuchipudi</h2>
        <p className="text-gray-400 mt-1 text-lg">
          Business Intelligence Analyst · Applied AI Engineer · Builder of Things That Actually Ship
        </p>
        <p className="text-gray-500 mt-2 text-sm">
          MS Applied Data Science, GPA 3.9 · Indiana University Indianapolis, Dec 2024 · Indianapolis, IN
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STAT_CARDS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-gray-900 border border-gray-800 p-4 flex flex-col gap-1"
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="font-bold text-white text-sm">{stat.label}</p>
            <p className="text-gray-500 text-xs">{stat.desc}</p>
          </div>
        ))}
      </div>

      {/* What makes her different */}
      <div
        className="rounded-xl border p-5"
        style={{ borderColor: character.color + '44', background: character.colorLight + '10' }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: character.color }}>
          {character.name} says:
        </p>
        <p className="text-gray-200 leading-relaxed">{CHARACTER_QUOTES[character.id]}</p>
      </div>

      {/* Skills */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
          {character.name}&apos;s skill radar
        </p>
        <div className="flex flex-wrap gap-2">
          {character.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full text-sm font-medium border"
              style={{
                borderColor: character.color + '55',
                color: character.color,
                background: character.colorLight + '15',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
