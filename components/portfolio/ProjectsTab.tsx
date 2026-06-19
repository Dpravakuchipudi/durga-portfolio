'use client'

import { motion } from 'framer-motion'
import { Character } from '@/lib/characters'
import { PROJECTS } from '@/lib/projects'
import { GithubRepo } from '@/lib/github'
import ProjectCard from './ProjectCard'

interface ProjectsTabProps {
  character: Character
  githubRepos: GithubRepo[]
  githubError: boolean
}

export default function ProjectsTab({ character, githubRepos, githubError }: ProjectsTabProps) {
  const repoMap = new Map<string, GithubRepo>()
  for (const repo of githubRepos) {
    repoMap.set(repo.name.toLowerCase(), repo)
  }

  const highlightSet = new Set(character.highlights.map((h) => h.toLowerCase()))

  const highlighted = PROJECTS.filter((p) => highlightSet.has(p.id.toLowerCase()))
  const rest = PROJECTS.filter((p) => !highlightSet.has(p.id.toLowerCase()))
  const ordered = [...highlighted, ...rest]

  return (
    <motion.div
      key="projects"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {githubError && (
        <div className="text-xs text-gray-500 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2">
          Couldn&apos;t reach GitHub — showing local project data.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ordered.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            characterId={character.id}
            characterColor={character.color}
            githubData={repoMap.get(project.repoName.toLowerCase())}
            highlighted={highlightSet.has(project.id.toLowerCase())}
            index={i}
          />
        ))}
      </div>
    </motion.div>
  )
}
