"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { fetchLatestRepos, type GitHubRepo } from "@/lib/github";

export default function SocialFeed() {
  const { t } = useLanguage();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRepos() {
      // Assuming GitHub username is janarth-24
      const data = await fetchLatestRepos("janarth-24", 4);
      setRepos(data);
      setLoading(false);
    }
    loadRepos();
  }, []);

  return (
    <section
      data-kb-section="activity"
      className="relative py-24 p-6 sm:p-10 md:p-14 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ice-50">
              {/* Fallback to hardcoded string if i18n not updated */}
              {t("activity.title") || "Activity & Posts"}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-ice-300">
              {t("activity.subtitle") || "Recent repositories and professional updates."}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* GitHub Column */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <h3 className="text-2xl font-semibold text-ice-100 mb-2 flex items-center gap-3">
                <svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden>
                  <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                GitHub Repositories
              </h3>
            </Reveal>

            {loading ? (
              <div className="flex justify-center items-center h-48 text-ice-400">Loading...</div>
            ) : repos.length > 0 ? (
              repos.map((repo, idx) => (
                <Reveal key={repo.id} delay={idx * 100}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-md hover:bg-white/[0.04] transition-all duration-300 pointer-events-auto"
                  >
                    <h4 className="text-lg font-bold text-ice-50">{repo.name}</h4>
                    <p className="text-sm text-ice-300 mt-2 mb-4 line-clamp-2">
                      {repo.description || "No description provided."}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-ice-400">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-ice-500" />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        ★ {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        ⑂ {repo.forks_count}
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))
            ) : (
              <div className="text-ice-400">No public repositories found.</div>
            )}
          </div>

          {/* LinkedIn Column */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <h3 className="text-2xl font-semibold text-ice-100 mb-2 flex items-center gap-3">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                </svg>
                LinkedIn Updates
              </h3>
            </Reveal>

            {/* Note about LinkedIn embedding */}
            <Reveal delay={100}>
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-md">
                <div className="text-ice-300 text-sm mb-4">
                  <p className="mb-2"><strong>Note:</strong> Due to LinkedIn&apos;s API restrictions, dynamic fetching without authentication is not possible.</p>
                  <p>You can embed specific posts here by copying the <em>&quot;Embed this post&quot;</em> code from LinkedIn.</p>
                </div>
                
                {/* Example placeholder for native LinkedIn Embed */}
                <div className="bg-ink-1/50 rounded-xl flex items-center justify-center p-4 border border-dashed border-white/10 min-h-[300px]">
                  <span className="text-ice-400 text-sm">LinkedIn Embed Code Goes Here</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
