export interface GithubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  updated_at: string
  topics: string[]
}

export async function fetchGitHubRepos(): Promise<GithubRepo[]> {
  const res = await fetch(
    'https://api.github.com/users/Dpravakuchipudi/repos?sort=updated&per_page=30',
    { next: { revalidate: 3600 } }
  )
  if (!res.ok) throw new Error('GitHub API failed')
  return res.json()
}
