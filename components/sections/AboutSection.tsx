"use client";

import Reveal from "@/components/Reveal";

const ABOUT_CARDS = [
  {
    label: "Technical Interests",
    text: "Full Stack Development, Python Engineering, Artificial Intelligence, Machine Learning, and Workflow Automation.",
  },
  {
    label: "Development Philosophy",
    text: "Write clean, maintainable code focused on solving real-world problems with reliable architecture and responsive UI.",
  },
  {
    label: "Currently Learning",
    text: "Applied Machine Learning pipelines, scalable async Python backends, and modern Next.js + 3D web experiences.",
  },
  {
    label: "What I Want to Build",
    text: "Practical, intelligent software products—from healthcare AI diagnostics to cross-platform personal finance tools.",
  },
] as const;

export default function AboutSection() {
  return (
    <section
      data-kb-section="about"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Editorial Profile Card */}
        <Reveal className="lg:col-span-5">
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/40 via-blue-500/20 to-violet-500/40">
            <div className="rounded-2xl bg-[#070b18] p-5 space-y-4">
              <div className="relative aspect-square rounded-xl overflow-hidden border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="./profile.png"
                  alt="Janarthanan P"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#04060d] via-[#04060d]/85 to-transparent">
                  <p className="text-base font-bold text-white">Janarthanan P</p>
                  <p className="text-xs text-cyan-300 mt-0.5">
                    B.E. Computer Science &amp; Engineering · 2027
                  </p>
                  <p className="text-xs text-slate-400">
                    Annai Mira College of Engineering &amp; Technology · CGPA 8.445/10
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#04060d] border border-white/10 p-3">
                  <p className="text-lg font-bold text-cyan-300">8.445</p>
                  <p className="text-[11px] text-slate-400">CGPA</p>
                </div>
                <div className="rounded-xl bg-[#04060d] border border-white/10 p-3">
                  <p className="text-lg font-bold text-violet-300">3</p>
                  <p className="text-[11px] text-slate-400">Internships</p>
                </div>
                <div className="rounded-xl bg-[#04060d] border border-white/10 p-3">
                  <p className="text-lg font-bold text-blue-300">1</p>
                  <p className="text-[11px] text-slate-400">Paper</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Editorial Bio & Focus Cards */}
        <div className="lg:col-span-7 space-y-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Engineering practical software with clarity and purpose.
            </h2>
          </Reveal>

          <Reveal delay={80} className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            <p>
              I am a final-year Computer Science and Engineering student at Annai Mira College of Engineering and Technology (Anna University), Vellore, with hands-on experience across Full Stack, Python, and Flutter development through three industry internships.
            </p>
            <p>
              I enjoy turning ideas into working products—spanning cross-platform personal finance apps, real-time deep learning crop diagnosis, and AI-powered learning platforms—and have published a research paper on Artificial Intelligence applications in healthcare at ICCIS 3.0.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {ABOUT_CARDS.map((card, idx) => (
              <Reveal
                key={card.label}
                delay={120 + idx * 60}
                className="rounded-2xl bg-[#070b18]/90 border border-white/10 p-5 hover:border-cyan-400/40 transition-colors"
              >
                <p className="font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">
                  {card.label}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {card.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
