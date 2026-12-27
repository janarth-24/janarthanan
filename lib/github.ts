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

export const INITIAL_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "aquanova",
    description:
      "Full-stack Water Purifier E-Commerce platform with Expo mobile app, React admin panel, Firebase, Razorpay & n8n automation.",
    html_url: "https://github.com/janarth-24/aquanova",
    homepage: "https://aquanova-blond.vercel.app",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
    updated_at: "2026-12-27T00:00:00Z",
    fork: false,
  },
  {
    id: 2,
    name: "VaravuSelavu",
    description:
      "Personal Finance, Cashflow & Investment Tracker for Web and Mobile (React, TypeScript, FastAPI, PostgreSQL, Expo).",
    html_url: "https://github.com/janarth-24/VaravuSelavu",
    homepage: "https://varavu-selavu-sigma.vercel.app",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
    updated_at: "2026-12-27T00:00:00Z",
    fork: false,
  },
  {
    id: 3,
    name: "attendance",
    description:
      "Flutter-based Academic Management app with live GPS geofencing attendance and Firebase Cloud Functions.",
    html_url: "https://github.com/janarth-24/attendance",
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    language: "Dart",
    updated_at: "2026-12-20T00:00:00Z",
    fork: false,
  },
  {
    id: 4,
    name: "kidney-disease-prediction",
    description:
      "Machine learning kidney disease classification & risk prediction comparing SVM, Random Forest, and XGBoost.",
    html_url: "https://github.com/janarth-24/kidney-disease-prediction",
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    language: "Python",
    updated_at: "2026-12-15T00:00:00Z",
    fork: false,
  },
];

export async function fetchLatestRepos(username: string, count: number = 4): Promise<GitHubRepo[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=${count}`,
      {
        signal: controller.signal,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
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
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}
