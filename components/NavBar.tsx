"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export default function NavBar() {
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(`[data-kb-section="${item.id}"]`)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-kb-section");
            if (id) setActive(id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    const target = document.querySelector<HTMLElement>(`[data-kb-section="${id}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden md:flex items-center gap-6 pointer-events-auto bg-white/[0.04] backdrop-blur-md px-7 py-2.5 rounded-full border border-white/10 shadow-lg"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => goTo(item.id)}
            className={`text-xs sm:text-sm font-medium tracking-wide transition-colors uppercase relative group cursor-pointer ${
              isActive ? "text-cyan-300" : "text-slate-300 hover:text-white"
            }`}
          >
            {item.label}
            <span
              className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 ${
                isActive ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
