"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function NavBar() {
  const { t } = useLanguage();

  const NAV_ITEMS = [
    { id: "hero", label: t("nav.home") },
    { id: "about", label: t("nav.about") },
    { id: "experience", label: t("nav.experience") },
    { id: "project1", label: t("nav.project") },
    { id: "education", label: t("nav.education") },
    { id: "contact", label: t("nav.contact") },
  ];

  const goTo = (id: string) => {
    const target = document.querySelector<HTMLElement>(
      `[data-kb-section="${id}"]`
    );
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="hidden md:flex items-center gap-7 pointer-events-auto bg-white/5 backdrop-blur-md px-8 py-3 rounded-full border border-white/10 shadow-lg">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => goTo(item.id)}
          className="text-sm font-medium tracking-wide text-ice-300 hover:text-ice-50 transition-colors uppercase relative group cursor-pointer"
        >
          {item.label}
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-ice-50 transition-all duration-300 group-hover:w-full"></span>
        </button>
      ))}
    </nav>
  );
}
