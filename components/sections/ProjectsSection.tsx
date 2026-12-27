"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import type { ProjectDetail } from "@/components/ProjectModal";
import { PROJECTS, type PortfolioProject } from "@/lib/portfolio-data";

const CATEGORIES = ["All", "Full Stack", "Mobile", "AI / ML", "Web"] as const;

function ProjectCardMedia({
  project,
  onOpen,
  isFeatured,
}: {
  project: PortfolioProject;
  onOpen: () => void;
  isFeatured: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const images = project.media ?? [];
  const currentSrc = images[activeIdx];

  if (currentSrc) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#04060d] flex items-center justify-center ${
          isFeatured
            ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10"
            : "aspect-[16/9] border-b border-white/10"
        }`}
      >
        {isFeatured && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_70%)]"
          />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentSrc}
          alt={`${project.name.en} preview ${activeIdx + 1}`}
          loading="lazy"
          decoding="async"
          onClick={onOpen}
          className={`relative z-10 w-full h-full transition-transform duration-500 cursor-pointer ${
            isFeatured
              ? "object-contain rounded-xl max-h-[360px] shadow-2xl border border-white/10 group-hover:scale-[1.02]"
              : "object-cover object-top group-hover:scale-[1.03]"
          }`}
        />
        {!isFeatured && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b18]/80 via-transparent to-transparent" />
        )}

        <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#04060d]/90 backdrop-blur-sm border border-cyan-400/30 text-cyan-300">
            {project.num} · {project.category}
          </span>
          {project.featured && (
            <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_12px_rgba(34,211,238,0.4)]">
              Featured
            </span>
          )}
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-[#04060d]/90 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(i);
                }}
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-all cursor-pointer ${
                  i === activeIdx
                    ? "bg-cyan-400 text-[#04060d] font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {isFeatured ? (i === 0 ? "Web" : "Mobile") : i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onOpen}
      className={`relative aspect-[16/9] p-6 bg-gradient-to-br ${project.accent} border-b border-white/10 cursor-pointer flex flex-col justify-between overflow-hidden`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#04060d]/80 border border-cyan-400/30 text-cyan-300">
          {project.num} · {project.category}
        </span>
      </div>
      <div className="rounded-xl bg-[#04060d]/75 border border-white/10 p-3.5 font-mono text-[11px] text-cyan-200/90 space-y-1">
        <p className="text-slate-400">$ pipeline --model cnn-tomato</p>
        <p>&gt; Leaf Diagnosis → Severity → Yield Loss API</p>
      </div>
    </div>
  );
}

export default function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectDetail) => void;
}) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const countFor = (cat: (typeof CATEGORIES)[number]) =>
    cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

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
          {CATEGORIES.map((cat) => (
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
              {cat} ({countFor(cat)})
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetrical Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visible.map((p: PortfolioProject, idx: number) => {
          const isFeatured = Boolean(p.featured && filter === "All");
          return (
            <Reveal
              key={p.num}
              delay={idx * 70}
              as="article"
              className={`rounded-2xl bg-[#070b18]/90 border border-white/10 overflow-hidden hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.14)] transition-all duration-300 group ${
                isFeatured
                  ? "lg:col-span-2 grid grid-cols-1 lg:grid-cols-12"
                  : "flex flex-col justify-between"
              }`}
            >
              <div className={isFeatured ? "lg:col-span-6" : ""}>
                <ProjectCardMedia
                  project={p}
                  isFeatured={isFeatured}
                  onOpen={() => onSelectProject(p)}
                />
              </div>

              <div
                className={`flex flex-col justify-between ${
                  isFeatured ? "lg:col-span-6" : "flex-1"
                }`}
              >
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-cyan-200 transition-colors">
                      {p.name.en}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-cyan-200/80 mt-1">
                      {p.tagline.en}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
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

                  <div className="flex flex-wrap gap-1.5 pt-1">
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
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
