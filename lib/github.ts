export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
  fork: boolean;
}

export async function fetchLatestRepos(username: string, count: number = 4): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=${count}&_t=${Date.now()}`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!res.ok) {
      console.error("Failed to fetch GitHub repos");
      return [];
    }

    const repos: GitHubRepo[] = await res.json();
    // Filter out forks if preferred, or just return the latest updated ones.
    return repos.filter(repo => !repo.fork).slice(0, count);
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return [];
  }
}
