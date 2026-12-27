"use client";

import Reveal from "@/components/Reveal";
import { SKILLS_FLAT } from "@/lib/skills";
import { SKILL_CATEGORIES } from "@/lib/portfolio-data";

export default function SkillsSection() {
  return (
    <section
      data-kb-section="skills"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
    >
      <Reveal className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
          Skills Dashboard
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Verified Technologies &amp; Core Stack
        </h2>
      </Reveal>

      {/* Floating Technology Icons Strip */}
      <div className="flex flex-wrap gap-3 mb-10">
        {SKILLS_FLAT.map((s, idx) => (
          <div
            key={s.slug}
            style={{ animationDelay: `${(idx % 5) * 0.4}s` }}
            className="float-icon inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#070b18]/90 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all text-xs sm:text-sm text-slate-200"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" style={{ color: `#${s.hex}` }} aria-hidden>
              <path d={s.path} />
            </svg>
            <span>{s.title}</span>
          </div>
        ))}
      </div>

      {/* Bento Grid Skill Categories */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <Reveal
            key={cat.title}
            delay={idx * 70}
            className="relative rounded-2xl bg-[#070b18]/90 border border-white/10 p-6 hover:border-cyan-400/45 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${cat.accent}`} />
              <span className="font-mono text-[11px] text-slate-500">0{idx + 1}</span>
            </div>
            <h3 className="text-base font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-md text-xs bg-[#04060d] border border-white/10 text-slate-300 group-hover:border-cyan-500/25 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
