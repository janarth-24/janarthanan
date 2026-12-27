"use client";

import FuturisticHero3D from "@/components/FuturisticHero3D";
import DeveloperTerminal from "@/components/DeveloperTerminal";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/portfolio-data";

export default function HeroSection({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  return (
    <section
      data-kb-section="hero"
      className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:py-14 min-h-[calc(100vh-5rem)] flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Editorial Hero Typography & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Available for Software &amp; Full Stack Opportunities
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-slate-400">
              HELLO, I&apos;M
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
              JANARTHANAN
            </h1>
            <p className="text-lg sm:text-2xl font-semibold text-white/95 pt-1">
              Software Developer crafting digital experiences.
            </p>
            <p className="text-xs sm:text-sm font-mono text-cyan-300/90">
              Software Developer <span className="text-violet-400">|</span> Full Stack Developer <span className="text-violet-400">|</span> Python Developer
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
            I build modern web applications, intelligent solutions, and practical software products.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_0_25px_rgba(59,130,246,0.35)] hover:brightness-110 transition-all cursor-pointer"
            >
              View Projects <span aria-hidden>→</span>
            </button>

            <a
              href="./resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-slate-900/80 border border-cyan-400/30 text-cyan-100 hover:border-cyan-300 hover:bg-cyan-500/10 transition-all"
            >
              Download Resume ↗
            </a>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-slate-900/70 border border-white/15 text-slate-200 hover:border-white/35 transition-all cursor-pointer"
            >
              Contact Me
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-1">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right: 3D CyberSphere + Interactive Developer Terminal */}
        <div className="lg:col-span-5 space-y-5">
          <div className="w-full h-[250px] sm:h-[300px] relative">
            <div
              aria-hidden
              className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-violet-600/20 blur-3xl pointer-events-none"
            />
            <FuturisticHero3D />
          </div>
          <DeveloperTerminal />
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="hidden lg:flex items-center gap-3 mt-10">
        <span className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-indicator__rail" />
        </span>
      </div>
    </section>
  );
}
