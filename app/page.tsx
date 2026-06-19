'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import BootGremlin from '@/components/characters/BootGremlin'

export default function BootScreen() {
  const router = useRouter()

  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Animated glow blob */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl"
        style={{ background: '#6366f120' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center gap-8"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Bouncing gremlin */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <BootGremlin width={100} height={100} />
        </motion.div>

        {/* Title */}
        <div className="space-y-2">
          <motion.h1
            className="text-5xl sm:text-6xl font-black tracking-tight text-white"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            Portfolio Quest
          </motion.h1>

          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5 }}
          >
            Durga Pravallika Kuchipudi —{' '}
            <span className="text-white">AI Engineer · BI Analyst · Builder of Things That Actually Ship</span>
          </motion.p>
        </div>

        {/* CTA */}
        <motion.button
          onClick={() => router.push('/select')}
          className="relative group px-8 py-4 rounded-2xl font-bold text-lg text-white overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: 'linear-gradient(135deg, #6d28d9, #4338ca)' }}
          />
          <span className="relative z-10">Choose your guide →</span>
        </motion.button>

        <motion.p
          className="text-gray-600 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          4 gremlin guides · each knows a different side of the brain
        </motion.p>
      </motion.div>
    </main>
  )
}
