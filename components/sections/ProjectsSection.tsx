"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import type { ProjectDetail } from "@/components/ProjectModal";
import { PROJECTS, type PortfolioProject } from "@/lib/portfolio-data";

export default function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectDetail) => void;
}) {
  const [filter, setFilter] = useState<"All" | "Full Stack" | "Mobile" | "AI / ML" | "Web">("All");

  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      data-kb-section="projects"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
            Featured Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Real-World Systems &amp; Applications
          </h2>
        </Reveal>

        <div className="flex flex-wrap gap-2">
          {(["All", "Full Stack", "Mobile", "AI / ML", "Web"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                filter === cat
                  ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white border-transparent shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                  : "bg-[#070b18] text-slate-300 border-white/10 hover:border-cyan-400/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetrical Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visible.map((p: PortfolioProject, idx: number) => (
          <Reveal
            key={p.num}
            delay={idx * 70}
            as="article"
            className={`rounded-2xl bg-[#070b18]/90 border border-white/10 overflow-hidden hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.14)] transition-all duration-300 group flex flex-col justify-between ${
              p.featured && filter === "All" ? "lg:col-span-2" : ""
            }`}
          >
            <div>
              {/* Real GitHub Project Screenshot (or clean gradient header if none) */}
              {p.media && p.media[0] ? (
                <div
                  onClick={() => onSelectProject(p)}
                  className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#04060d] cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.media[0]}
                    alt={p.name.en}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b18] via-transparent to-transparent opacity-70" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#04060d]/85 backdrop-blur-sm border border-cyan-400/30 text-cyan-300">
                      {p.num} · {p.category}
                    </span>
                    {p.featured && (
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => onSelectProject(p)}
                  className={`relative p-6 sm:p-7 bg-gradient-to-br ${p.accent} border-b border-white/10 cursor-pointer overflow-hidden`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#04060d]/80 border border-cyan-400/30 text-cyan-300">
                      {p.num} · {p.category}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-5">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-cyan-200 transition-colors">
                    {p.name.en}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-cyan-200/80 mt-1">
                    {p.tagline.en}
                  </p>
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {p.desc.en}
                </p>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                    Main Features
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-none" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-md text-xs bg-[#04060d] border border-white/10 text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectProject(p)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Case Study →
              </button>
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#04060d] border border-cyan-400/30 text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                >
                  Live Demo ↗
                </a>
              )}
              {p.apk && (
                <a
                  href={p.apk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                >
                  Android APK / Mobile ↗
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#04060d] border border-white/15 text-slate-200 hover:border-white/35 transition-colors"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
