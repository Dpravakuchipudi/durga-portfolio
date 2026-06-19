import { CHARACTERS } from '@/lib/characters'
import { fetchGitHubRepos, GithubRepo } from '@/lib/github'
import PortfolioClient from '@/components/portfolio/PortfolioClient'

interface PageProps {
  params: Promise<{ character: string }>
}

export async function generateStaticParams() {
  return CHARACTERS.map((c) => ({ character: c.id }))
}

export default async function PortfolioPage({ params }: PageProps) {
  const { character } = await params

  let githubRepos: GithubRepo[] = []
  let githubError = false
  try {
    githubRepos = await fetchGitHubRepos()
  } catch {
    githubError = true
  }

  return (
    <PortfolioClient
      characterId={character}
      githubRepos={githubRepos}
      githubError={githubError}
    />
  )
}
