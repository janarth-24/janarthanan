"use client";

import { useState } from "react";
import SmoothScroll from "@/components/smooth-scroll";
import NavBar from "@/components/NavBar";
import SocialFeed from "@/components/SocialFeed";
import ProjectModal, { type ProjectDetail } from "@/components/ProjectModal";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TimelineSection from "@/components/sections/TimelineSection";
import ContactSection from "@/components/sections/ContactSection";
import RagAssistant from "@/components/RagAssistant";

export default function Home() {
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector<HTMLElement>(`[data-kb-section="${id}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#04060d] text-slate-100 relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-white">
        {/* Futuristic Ambient Lighting & Cyber Grid */}
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 cyber-grid" />
        <div
          aria-hidden
          className="pointer-events-none fixed -top-40 left-1/4 w-[540px] h-[540px] rounded-full bg-cyan-500/10 blur-[120px] z-0"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-violet-600/10 blur-[120px] z-0"
        />

        {/* Sticky Futuristic Navbar */}
        <header className="sticky top-0 inset-x-0 z-50 bg-[#04060d]/80 backdrop-blur-md border-b border-cyan-500/15">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-white cursor-pointer"
            >
              <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" aria-hidden />
              <span>JANARTHANAN P</span>
            </button>

            <NavBar />

            <div className="flex items-center gap-2">
              <a
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:brightness-110 transition-all"
              >
                Resume ↗
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-cyan-500/25 bg-slate-900/80 text-cyan-300 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  {mobileMenuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-cyan-500/15 bg-[#04060d]/95 backdrop-blur-md px-4 py-4 space-y-1.5">
              {[
                { id: "hero", label: "Home" },
                { id: "about", label: "About" },
                { id: "skills", label: "Skills" },
                { id: "projects", label: "Projects" },
                { id: "experience", label: "Experience" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-cyan-500/10 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white mt-2"
              >
                Download Resume ↗
              </a>
            </div>
          )}
        </header>

        <main className="relative z-10">
          <HeroSection onNavigate={scrollToSection} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setActiveProject} />
          <TimelineSection />
          <div className="border-t border-white/10">
            <SocialFeed />
          </div>
          <ContactSection />
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
        <RagAssistant />
      </div>
    </SmoothScroll>
  );
}
