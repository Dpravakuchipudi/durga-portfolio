'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { CHARACTERS } from '@/lib/characters'
import GlitchGremlin from '@/components/characters/GlitchGremlin'
import ZippyGremlin from '@/components/characters/ZippyGremlin'
import NerdoGremlin from '@/components/characters/NerdoGremlin'
import ChaosGremlin from '@/components/characters/ChaosGremlin'

const GREMLIN_MAP: Record<string, React.ComponentType<{ width?: number; height?: number }>> = {
  glitch: GlitchGremlin,
  zippy: ZippyGremlin,
  nerdo: NerdoGremlin,
  chaos: ChaosGremlin,
}

export default function SelectPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const router = useRouter()

  const handleGo = () => {
    if (selected) router.push(`/portfolio/${selected}`)
  }

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-12 flex flex-col items-center">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <motion.div
        className="relative z-10 w-full max-w-3xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-black text-white">Who&apos;s taking you in?</h1>
          <p className="text-gray-400 mt-3 text-base">Each gremlin knows a different side of my brain.</p>
        </div>

        {/* Character grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {CHARACTERS.map((character, i) => {
            const GremlinComponent = GREMLIN_MAP[character.id]
            const isSelected = selected === character.id

            return (
              <motion.button
                key={character.id}
                onClick={() => setSelected(character.id)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative rounded-2xl bg-gray-900 border-2 p-6 flex flex-col items-center gap-4 text-left cursor-pointer transition-all"
                style={{
                  borderColor: isSelected ? character.color : '#1f2937',
                  boxShadow: isSelected ? `0 0 0 1px ${character.color}33, 0 8px 32px ${character.color}22` : 'none',
                }}
              >
                {/* Selected indicator */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: character.color }}
                    >
                      ✓
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Gremlin SVG */}
                <motion.div
                  animate={isSelected ? { y: [0, -6, 0] } : {}}
                  transition={{ duration: 1.2, repeat: isSelected ? Infinity : 0, ease: 'easeInOut' }}
                >
                  {GremlinComponent && <GremlinComponent width={100} height={100} />}
                </motion.div>

                {/* Info */}
                <div className="w-full">
                  <p
                    className="text-xl font-black tracking-wide"
                    style={{ color: isSelected ? character.color : 'white' }}
                  >
                    {character.name}
                  </p>
                  <p className="text-gray-400 text-sm font-medium">{character.role}</p>
                  <p className="text-gray-500 text-xs mt-2 italic leading-relaxed">{character.tagline}</p>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* CTA button */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            onClick={handleGo}
            disabled={!selected}
            className="px-10 py-4 rounded-2xl font-bold text-lg text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={
              selected
                ? {
                    background: `linear-gradient(135deg, ${CHARACTERS.find((c) => c.id === selected)?.color ?? '#6366f1'}, ${CHARACTERS.find((c) => c.id === selected)?.color ?? '#4f46e5'}cc)`,
                  }
                : { background: '#374151' }
            }
            whileHover={selected ? { scale: 1.04 } : {}}
            whileTap={selected ? { scale: 0.97 } : {}}
          >
            Let&apos;s go →
          </motion.button>
        </motion.div>
      </motion.div>
    </main>
  )
}
