"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { fetchLatestRepos, INITIAL_REPOS, type GitHubRepo } from "@/lib/github";

export default function SocialFeed() {
  const { t } = useLanguage();
  const [repos, setRepos] = useState<GitHubRepo[]>(INITIAL_REPOS);
  const [loading] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadRepos() {
      const data = await fetchLatestRepos("janarth-24", 4);
      if (active && data.length > 0) {
        setRepos(data);
      }
    }
    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      data-kb-section="activity"
      className="relative py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
              Open Source &amp; Research
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t("activity.title") || "Activity & Updates"}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {t("activity.subtitle") || "Recent repositories and professional updates."}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* GitHub Column */}
          <div className="flex flex-col gap-4">
            <Reveal>
              <h3 className="text-lg font-semibold text-zinc-100 flex items-center gap-2.5">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden>
                  <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                GitHub Repositories
              </h3>
            </Reveal>

            {loading ? (
              <div className="space-y-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-32 rounded-2xl bg-white/[0.02] border border-white/5 animate-pulse"
                  />
                ))}
              </div>
            ) : repos.length > 0 ? (
              repos.map((repo, idx) => (
                <Reveal key={repo.id} delay={idx * 80}>
                  <div className="group bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/15 transition-all duration-300 pointer-events-auto">
                    <div className="flex items-start justify-between gap-3">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="hover"
                        className="text-lg font-bold text-ice-50 hover:text-blue-300 transition-colors inline-flex items-center gap-2"
                      >
                        {repo.name}
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden>
                          <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                      </a>
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/20 hover:bg-blue-500/25 transition-colors whitespace-nowrap"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>

                    <p className="text-sm text-ice-300 mt-2 mb-4 line-clamp-2 leading-relaxed">
                      {repo.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ice-400">
                      <div className="flex items-center gap-4">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 text-ice-200">
                            <span className="w-2 h-2 rounded-full bg-blue-400" />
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
                      <span className="font-mono text-[11px] text-ice-500">
                        Updated {new Date(repo.updated_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))
            ) : (
              <div className="text-ice-400">No public repositories found.</div>
            )}
          </div>

          {/* LinkedIn & Highlights Column */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <h3 className="text-2xl font-semibold text-ice-100 mb-2 flex items-center gap-3">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                </svg>
                LinkedIn &amp; Publications
              </h3>
            </Reveal>

            <Reveal delay={100}>
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-sm space-y-6 pointer-events-auto">
                <div>
                  <span className="inline-block text-[10px] uppercase tracking-widest text-blue-300 border border-blue-400/30 bg-blue-500/10 rounded-full px-2.5 py-0.5 mb-3">
                    Published Research Paper
                  </span>
                  <h4 className="text-base sm:text-lg font-semibold text-ice-50 leading-snug">
                    A Comprehensive Study of Artificial Intelligence Applications in Kidney Disease and Future Directions for Research
                  </h4>
                  <p className="text-xs sm:text-sm text-ice-300 mt-2 leading-relaxed">
                    Proceedings of ICCIS 3.0 · Dwaraka Doss Goverdhan Doss Vaishnav College, Chennai (Sep 2025) · ISBN: 978-93-94412-34-7
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-ice-100">Janarthanan P</p>
                    <p className="text-xs text-ice-400">Software · Full Stack · Flutter Developer</p>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/janarthanan-p-/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn frost-btn--primary !py-2 !px-4 text-xs font-medium inline-flex items-center gap-2 self-start sm:self-auto"
                  >
                    Connect on LinkedIn ↗
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
