export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

const REPO_FALLBACKS: Record<string, { description: string; homepage?: string }> = {
  aquanova: {
    description:
      "Full-stack Water Purifier E-Commerce platform with Expo mobile app, React admin panel, Firebase, Razorpay & n8n automation.",
    homepage: "https://aquanova-blond.vercel.app",
  },
  VaravuSelavu: {
    description:
      "Personal Finance, Cashflow & Investment Tracker for Web and Mobile (React, TypeScript, FastAPI, PostgreSQL, Expo).",
    homepage: "https://varavu-selavu-sigma.vercel.app",
  },
  attendance: {
    description:
      "Flutter-based Academic Management app with live GPS geofencing attendance and Firebase Cloud Functions.",
  },
  "kidney-disease-prediction": {
    description:
      "Machine learning kidney disease classification & risk prediction comparing SVM, Random Forest, and XGBoost.",
  },
  janarthanan: {
    description:
      "Interactive 3D developer portfolio built with Next.js, React Three Fiber, Tailwind CSS, and Lenis.",
    homepage: "https://janarthanan-seven.vercel.app",
  },
};

export async function fetchLatestRepos(username: string, count: number = 4): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=${count}`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!res.ok) {
      console.error("Failed to fetch GitHub repos");
      return [];
    }

    const repos: GitHubRepo[] = await res.json();
    return repos
      .filter((repo) => !repo.fork)
      .slice(0, count)
      .map((repo) => {
        const fb = REPO_FALLBACKS[repo.name];
        return {
          ...repo,
          description: repo.description || fb?.description || "Software development project.",
          homepage: repo.homepage || fb?.homepage || null,
        };
      });
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return [];
  }
}
