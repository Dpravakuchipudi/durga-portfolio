'use client'

import { motion } from 'framer-motion'
import { Project } from '@/lib/projects'
import { GithubRepo } from '@/lib/github'

const BADGE_STYLES: Record<string, string> = {
  blue: 'bg-blue-900/50 text-blue-300 border border-blue-700',
  purple: 'bg-purple-900/50 text-purple-300 border border-purple-700',
  green: 'bg-green-900/50 text-green-300 border border-green-700',
  orange: 'bg-orange-900/50 text-orange-300 border border-orange-700',
}

interface ProjectCardProps {
  project: Project
  characterId: string
  characterColor: string
  githubData?: GithubRepo
  highlighted?: boolean
  index: number
}

export default function ProjectCard({
  project,
  characterId,
  characterColor,
  githubData,
  highlighted,
  index,
}: ProjectCardProps) {
  const quip = project.quips[characterId as keyof typeof project.quips] ?? ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="rounded-xl bg-gray-900 border border-gray-800 p-5 flex flex-col gap-3 hover:border-gray-600 transition-colors"
      style={highlighted ? { borderColor: characterColor + '55' } : {}}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          {highlighted && (
            <span
              className="text-[10px] font-bold px-1.5 py-0.5 rounded"
              style={{ background: characterColor + '25', color: characterColor }}
            >
              ★ FEATURED
            </span>
          )}
          <h3 className="font-bold text-white text-base leading-tight">{project.name}</h3>
        </div>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-white transition-colors shrink-0"
          aria-label={`View ${project.name} on GitHub`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
      </div>

      {/* Badge */}
      <span className={`self-start text-[11px] font-semibold px-2 py-0.5 rounded ${BADGE_STYLES[project.badgeColor]}`}>
        {project.badge}
      </span>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{project.desc}</p>

      {/* GitHub stats */}
      {githubData && (
        <div className="flex items-center gap-3 text-[12px] text-gray-500">
          {githubData.stargazers_count > 0 && (
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {githubData.stargazers_count}
            </span>
          )}
          {githubData.language && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
              {githubData.language}
            </span>
          )}
        </div>
      )}

      {/* Stack pills */}
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[11px] px-2 py-0.5 rounded-full bg-gray-800 text-gray-300 border border-gray-700"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Character quip */}
      <p className="text-[12px] italic border-t border-gray-800 pt-3" style={{ color: characterColor }}>
        &ldquo;{quip}&rdquo;
      </p>
    </motion.div>
  )
}
