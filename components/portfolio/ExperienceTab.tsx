'use client'

import { motion } from 'framer-motion'
import { Character } from '@/lib/characters'

const EXPERIENCE = [
  {
    title: 'Business Intelligence Analyst',
    company: 'Jane Pauley Community Health Center',
    location: 'Indianapolis, IN',
    period: '2024 — Present',
    tag: 'Current',
    bullets: [
      'Built AskJane: production MCP-based NL-to-SQL + RAG copilot deployed under HIPAA',
      'Designed Microsoft Fabric Medallion Architecture for enterprise data platform',
      'Power BI Behavioral Health Capacity Index Dashboard — operational analytics at scale',
      'Data Governance Chatbot in Copilot Studio + Power Automate for internal teams',
    ],
  },
  {
    title: 'Research Data Scientist',
    company: 'MARLA Lab, IU Indianapolis',
    location: 'Indianapolis, IN',
    period: '2023 — 2024',
    tag: 'Research',
    bullets: [
      'Geospatial AI and knowledge graphs for healthcare equity analysis',
      "Indiana's Landscape of Care — spatial semantic search across Indiana health systems",
      'NASA EVA network science analysis — graph-theoretic analysis of spacewalk data',
      'Collaborated with interdisciplinary teams on AR/HCI research initiatives',
    ],
  },
  {
    title: 'Data Science Intern',
    company: 'G Technologies / UnitedHealth Group',
    location: 'Remote',
    period: '2023',
    tag: 'Internship',
    bullets: [
      'ML pipelines supporting UnitedHealth Group analytics infrastructure',
      'Data engineering and analysis for healthcare operations',
    ],
  },
  {
    title: 'Senior Data Analyst',
    company: 'Chicago Education Advocacy Cooperative',
    location: 'Chicago, IL',
    period: '2022 — 2023',
    tag: 'Analytics',
    bullets: [
      'Data analysis and visualization for education policy advocacy',
      'Built dashboards informing policy decisions across Chicago school districts',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Dhani Finance',
    location: 'India',
    period: '2020 — 2022',
    tag: 'Engineering',
    bullets: [
      'Fintech software engineering — Python backend systems',
      'Built and maintained data pipelines for financial analytics',
    ],
  },
]

const TAG_STYLES: Record<string, string> = {
  Current: 'bg-green-900/50 text-green-300 border border-green-700',
  Research: 'bg-blue-900/50 text-blue-300 border border-blue-700',
  Internship: 'bg-yellow-900/50 text-yellow-300 border border-yellow-700',
  Analytics: 'bg-orange-900/50 text-orange-300 border border-orange-700',
  Engineering: 'bg-purple-900/50 text-purple-300 border border-purple-700',
}

interface ExperienceTabProps {
  character: Character
}

export default function ExperienceTab({ character }: ExperienceTabProps) {
  return (
    <motion.div
      key="experience"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {EXPERIENCE.map((exp, i) => (
        <motion.div
          key={exp.company}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="rounded-xl bg-gray-900 border border-gray-800 p-5 hover:border-gray-700 transition-colors"
        >
          <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
            <div>
              <h3 className="font-bold text-white">{exp.title}</h3>
              <p className="text-gray-400 text-sm">
                {exp.company} · {exp.location}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${TAG_STYLES[exp.tag]}`}>
                {exp.tag}
              </span>
              <span className="text-xs text-gray-500">{exp.period}</span>
            </div>
          </div>
          <ul className="space-y-1.5">
            {exp.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2 text-sm text-gray-400">
                <span style={{ color: character.color }} className="mt-1 text-xs shrink-0">
                  ▸
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  )
}
