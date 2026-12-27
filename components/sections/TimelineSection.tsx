"use client";

import Reveal from "@/components/Reveal";
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  EXPLORING_ITEMS,
  PUBLICATION,
} from "@/lib/portfolio-data";

export default function TimelineSection() {
  return (
    <>
      {/* Experience Timeline */}
      <section
        data-kb-section="experience"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
      >
        <Reveal className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
            Professional Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience &amp; Internships
          </h2>
        </Reveal>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[7px] sm:before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-violet-600">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal
              key={exp.company}
              delay={idx * 80}
              as="article"
              className="relative rounded-2xl bg-[#070b18]/90 border border-white/10 p-6 sm:p-7 hover:border-cyan-400/40 transition-colors"
            >
              <span
                aria-hidden
                className="absolute -left-[23px] sm:-left-[29px] top-7 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-[#04060d] shadow-[0_0_12px_#22d3ee]"
              />
              <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                  <p className="text-sm text-cyan-300/90 mt-0.5">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-300 px-3 py-1 rounded-full border border-white/10 bg-[#04060d] self-start whitespace-nowrap">
                  {exp.period}
                </span>
              </header>

              <ul className="space-y-2 mb-4 text-sm text-slate-300">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 leading-relaxed">
                    <span className="mt-2 flex-none w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 rounded-md text-xs bg-[#04060d] border border-white/10 text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  {exp.certificates.map((cert) => (
                    <a
                      key={cert.url}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-cyan-300 hover:underline"
                    >
                      {cert.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education, Research & Achievements */}
      <section
        data-kb-section="education"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
      >
        <Reveal className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 mb-2">
            Academic &amp; Recognition
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education &amp; Research
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {EDUCATION.map((edu, idx) => (
            <Reveal
              key={edu.degree}
              delay={idx * 70}
              className="rounded-2xl bg-[#070b18]/90 border border-white/10 p-6 hover:border-violet-400/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-white">{edu.degree}</h3>
                  <span className="font-mono text-xs text-cyan-300 whitespace-nowrap">{edu.period}</span>
                </div>
                <p className="text-sm text-slate-400">{edu.institution}</p>
              </div>
              <p className="text-sm text-slate-200 mt-4 pt-3 border-t border-white/10 font-medium">
                {edu.score}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal className="rounded-2xl bg-[#070b18]/90 border border-violet-500/30 p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[10px] uppercase tracking-wider text-violet-300 border border-violet-400/30 bg-violet-500/10 rounded-full px-2.5 py-0.5 mb-3">
                Published Research · {PUBLICATION.date}
              </span>
              <h3 className="text-lg font-bold text-white mb-2">{PUBLICATION.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-2">{PUBLICATION.venue}</p>
              <p className="text-xs text-slate-400">{PUBLICATION.organizer}</p>
            </div>
            <p className="text-xs font-mono text-cyan-300 mt-4 pt-3 border-t border-white/10">
              ISBN: {PUBLICATION.isbn}
            </p>
          </Reveal>

          <Reveal className="rounded-2xl bg-[#070b18]/90 border border-white/10 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 mb-4">
              Leadership &amp; Hackathons
            </h3>
            <div className="space-y-3">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title} className="pb-3 border-b border-white/10 last:border-none last:pb-0">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Currently Exploring */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10">
        <Reveal className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
            Continuous Growth
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Currently Exploring
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPLORING_ITEMS.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 60}
              className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-500/25 via-transparent to-violet-500/25 hover:from-cyan-400/50 hover:to-violet-500/50 transition-all"
            >
              <div className="h-full rounded-2xl bg-[#070b18] p-6">
                <span className="font-mono text-[11px] text-cyan-300 uppercase tracking-wider">
                  {item.tag}
                </span>
                <h3 className="text-base font-bold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
