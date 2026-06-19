'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { CHARACTERS, Character } from '@/lib/characters'
import { GithubRepo } from '@/lib/github'
import GlitchGremlin from '@/components/characters/GlitchGremlin'
import ZippyGremlin from '@/components/characters/ZippyGremlin'
import NerdoGremlin from '@/components/characters/NerdoGremlin'
import ChaosGremlin from '@/components/characters/ChaosGremlin'
import AboutTab from './AboutTab'
import ProjectsTab from './ProjectsTab'
import ExperienceTab from './ExperienceTab'
import ContactTab from './ContactTab'

type Tab = 'about' | 'projects' | 'experience' | 'contact'

const TABS: { id: Tab; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const GREMLIN_MAP: Record<string, React.ComponentType<{ width?: number; height?: number }>> = {
  glitch: GlitchGremlin,
  zippy: ZippyGremlin,
  nerdo: NerdoGremlin,
  chaos: ChaosGremlin,
}

interface PortfolioClientProps {
  characterId: string
  githubRepos: GithubRepo[]
  githubError: boolean
}

export default function PortfolioClient({ characterId, githubRepos, githubError }: PortfolioClientProps) {
  const [activeTab, setActiveTab] = useState<Tab>('about')

  const character = CHARACTERS.find((c) => c.id === characterId)
  if (!character) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        <div className="text-center space-y-4">
          <p className="text-2xl font-bold">Character not found</p>
          <Link href="/select" className="text-blue-400 hover:underline">
            ← Choose a guide
          </Link>
        </div>
      </div>
    )
  }

  const GremlinComponent = GREMLIN_MAP[character.id]
  const dialogue = character.greeting[activeTab]

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-gray-950/95 backdrop-blur border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          {/* Gremlin icon */}
          <div className="shrink-0">
            {GremlinComponent && <GremlinComponent width={44} height={44} />}
          </div>

          {/* Dialogue bubble */}
          <div
            className="flex-1 rounded-xl px-4 py-2.5 text-sm leading-relaxed border"
            style={{
              background: character.colorLight + '12',
              borderColor: character.color + '40',
              color: '#e5e7eb',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span className="font-semibold" style={{ color: character.color }}>
                  {character.name}:{' '}
                </span>
                {dialogue}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Switch guide */}
          <Link
            href="/select"
            className="shrink-0 text-xs text-gray-500 hover:text-white border border-gray-700 hover:border-gray-500 px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
          >
            Switch guide
          </Link>
        </div>

        {/* Tab nav */}
        <div className="max-w-4xl mx-auto px-4 flex gap-1 pb-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative px-4 py-3 text-sm font-medium transition-colors"
              style={{ color: activeTab === tab.id ? character.color : '#6b7280' }}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ background: character.color }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'about' && <AboutTab key="about" character={character} />}
          {activeTab === 'projects' && (
            <ProjectsTab
              key="projects"
              character={character}
              githubRepos={githubRepos}
              githubError={githubError}
            />
          )}
          {activeTab === 'experience' && <ExperienceTab key="experience" character={character} />}
          {activeTab === 'contact' && <ContactTab key="contact" character={character} />}
        </AnimatePresence>
      </main>
    </div>
  )
}
