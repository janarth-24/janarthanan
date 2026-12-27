"use client";

import { useState } from "react";
import FrozenKeyboard from "@/components/FrozenKeyboard";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import CopyEmail from "@/components/CopyEmail";
import SocialFeed from "@/components/SocialFeed";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";
import type { Lang } from "@/lib/i18n";
import NavBar from "@/components/NavBar";

const EMAIL = "janarthanangp24@gmail.com";

// Localised content lives in `{ es, en }` objects inside these arrays so the
// page can be a straightforward array.map() at render time. Tech names stay
// as plain strings (they're brand names, not localised).
type Localised = { es: string; en: string };

type Project = ProjectDetail & {
  align: "left" | "right";
  section: "project1" | "project2" | "project3" | "project4";
  category: "Full Stack" | "AI / ML" | "Web";
  apk?: string;
};

const projects: Project[] = [
  {
    num: "01",
    name: {
      es: "VaravuSelavu",
      en: "VaravuSelavu",
    },
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "React Native",
      "Expo",
    ],
    desc: {
      es: "Rastreador personal de finanzas, flujo de caja e inversiones para Web y Móvil.",
      en: "Personal finance, cashflow & investment tracker for Web and Mobile.",
    },
    details: {
      es: "Aplicación full-stack de finanzas personales para registrar ingresos, gastos, transferencias entre cuentas, presupuestos, recordatorios de facturas, metas de ahorro e inversiones. Construida con React + TypeScript en Web, Expo React Native en Móvil y un backend asíncrono con FastAPI y PostgreSQL.",
      en: "Full-stack personal finance tracker to log income, expenses, account transfers, budgets, bill reminders, savings goals, and investments with CSV/PDF export. Built with React + TypeScript on Web, Expo React Native on Mobile, and an async FastAPI + PostgreSQL backend.",
    },
    url: "https://varavu-selavu-sigma.vercel.app",
    github: "https://github.com/janarth-24/VaravuSelavu",
    apk: "https://github.com/janarth-24/VaravuSelavu/tree/main/mobile",
    media: [
      "./projects/gestor-gastos/dashboard.png",
      "./projects/gestor-gastos/transacciones.png",
      "./projects/gestor-gastos/inversiones.png",
      "./projects/gestor-gastos/wallets.png",
    ],
    highlights: ["react", "python", "git", "github"],
    align: "left",
    section: "project1",
    category: "Full Stack",
  },
  {
    num: "02",
    name: {
      es: "Detección de Enfermedades en Plantas de Tomate",
      en: "Tomato Plant Disease Detection",
    },
    stack: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    desc: {
      es: "Modelo de deep learning para identificar múltiples enfermedades y predecir la pérdida de rendimiento.",
      en: "Deep learning model to identify multiple diseases and predict yield loss severity.",
    },
    details: {
      es: "Entrené un modelo de deep learning con imágenes de hojas de tomate para identificar múltiples enfermedades de plantas con alta precisión. Implementé un módulo de predicción de pérdida de rendimiento que estima la pérdida de producción basada en la severidad detectada, e integré el modelo con un backend en Flask para predicciones en tiempo real.",
      en: "Trained a deep learning model on tomato leaf images to identify multiple plant diseases with high prediction accuracy. Implemented a yield loss prediction module that estimates crop production loss based on the detected disease severity. Integrated the trained machine learning model with a Flask backend for real-time predictions.",
    },
    media: [
      "./projects/revio/analiticas-ia.png",
      "./projects/revio/analiticas.png",
      "./projects/revio/dashboard.png",
    ],
    highlights: ["python", "javascript", "html5", "css"],
    align: "right",
    section: "project2",
    category: "AI / ML",
  },
  {
    num: "03",
    name: {
      es: "NeuraLingua",
      en: "NeuraLingua",
    },
    stack: [
      "React.js",
      "Flask",
      "Python",
      "PostgreSQL",
      "SQLite",
      "JavaScript",
    ],
    desc: {
      es: "Plataforma de aprendizaje de inglés impulsada por IA con módulos interactivos.",
      en: "AI-Powered English Learning Platform featuring interactive modules.",
    },
    details: {
      es: "Contribuí al desarrollo de una plataforma de aprendizaje de inglés con IA, con módulos interactivos de Gramática, Escucha, Habla, Lectura, Escritura y Pensamiento Crítico. Desarrollé el frontend y backend usando React.js y Flask, asegurando una integración perfecta mediante APIs REST.",
      en: "Contributed to the development of an AI-powered English learning platform featuring interactive modules for Grammar, Listening, Speaking, Reading, Writing, Vocabulary, and Critical Thinking. Developed both frontend and backend functionalities using React.js and Flask, ensuring seamless integration between the user interface and REST APIs.",
    },
    media: [
      "./projects/aptia/panel.png",
      "./projects/aptia/landing.png",
      "./projects/aptia/cuestionario.png",
    ],
    highlights: ["react", "python", "postgresql", "javascript"],
    align: "left",
    section: "project3",
    category: "Full Stack",
  },
  {
    num: "04",
    name: {
      es: "Sitio Web Master SK Academy",
      en: "Master SK Academy Website",
    },
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
    ],
    desc: {
      es: "Sitio web educativo responsive para Master SK Academy con interfaz profesional.",
      en: "Responsive educational website for Master SK Academy with a professional UI.",
    },
    details: {
      es: "Desarrollé un sitio web educativo responsive para Master SK Academy, Vellore, usando HTML, CSS, JavaScript y Bootstrap. El sitio muestra listas de cursos, información académica y detalles de contacto con una interfaz de usuario limpia y profesional, optimizada para todos los dispositivos.",
      en: "Developed a responsive educational website for Master SK Academy, Vellore, using HTML, CSS, JavaScript, and Bootstrap. The website showcases course listings, academic information, and contact details with a clean and professional user interface, optimized for all devices.",
    },
    media: [
      "./projects/dianas/catalogo.png",
      "./projects/dianas/packs.png",
    ],
    highlights: ["html5", "css", "javascript"],
    align: "right",
    section: "project4",
    category: "Web",
  },
];

const experiences: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
  certificates?: Array<{ label: Localised; url: string }>;
}> = [
  {
    role: { es: "Flutter Developer Intern", en: "Flutter Developer Intern" },
    company: "Starvik Solution Pvt Ltd",
    period: { es: "Junio 2026 — Julio 2026", en: "June 2026 — July 2026" },
    location: { es: "Vellore, India", en: "Vellore, India" },
    summary: {
      es: "Desarrollo de aplicaciones móviles multiplataforma usando Flutter y Dart.",
      en: "Developed cross-platform mobile applications using Flutter and Dart for Android and iOS.",
    },
    bullets: [
      {
        es: "Diseñé e implementé interfaces de usuario responsivas siguiendo Material Design.",
        en: "Designed and implemented responsive user interfaces following Material Design principles.",
      },
      {
        es: "Integré APIs REST y servicios de Firebase, incluyendo Autenticación y Cloud Firestore.",
        en: "Integrated REST APIs and Firebase services, including Authentication and Cloud Firestore.",
      },
    ],
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
  },
  {
    role: { es: "Full Stack Developer Intern", en: "Full Stack Developer Intern" },
    company: "NeuraGlobal",
    period: { es: "Febrero 2026 — Marzo 2026", en: "February 2026 — March 2026" },
    location: { es: "Vellore, India", en: "Vellore, India" },
    summary: {
      es: "Contribuí al desarrollo de Lingua AI, una plataforma de aprendizaje de idiomas basada en IA.",
      en: "Contributed to the development of Lingua AI, an AI-powered language learning platform by developing both frontend and backend features.",
    },
    bullets: [
      {
        es: "Desarrollé e integré módulos backend, APIs REST y bases de datos.",
        en: "Developed and integrated backend modules, REST APIs, and database operations.",
      },
      {
        es: "Colaboré para conectar los componentes frontend con los servicios backend.",
        en: "Collaborated with cross-functional teams to connect frontend components with backend services.",
      },
    ],
    stack: ["React", "Python", "REST APIs", "SQL"],
  },
  {
    role: { es: "AI & Cloud Intern", en: "AI & Cloud Intern" },
    company: "Edunet Foundation",
    period: { es: "Junio 2025 — Julio 2025", en: "June 2025 — July 2025" },
    location: { es: "Remoto", en: "Remote" },
    summary: {
      es: "Pasantía intensiva de 4 semanas sobre Inteligencia Artificial y Tecnologías Cloud.",
      en: "4-week internship focused on Artificial Intelligence and IBM Cloud Technologies.",
    },
    bullets: [
      {
        es: "Apliqué conceptos de machine learning y fundamentos de cloud para construir soluciones IA.",
        en: "Applied machine learning concepts and cloud computing fundamentals to build AI-based solutions.",
      },
      {
        es: "Experiencia práctica con flujos de IA, análisis de datos y desarrollo de aplicaciones.",
        en: "Gained hands-on experience with AI workflows, data analysis, and cloud-based app development.",
      },
    ],
    stack: ["AI", "IBM Cloud", "Python", "Machine Learning"],
  },
];

const education: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
  {
    role: { es: "Bachelor of Engineering (B.E.) – CSE", en: "Bachelor of Engineering (B.E.) – CSE" },
    company: "Annai Mira College of Engineering and Technology",
    period: { es: "2023 — 2027", en: "2023 — 2027" },
    location: { es: "Anna University", en: "Anna University" },
    summary: {
      es: "CGPA: 8.445/10",
      en: "CGPA: 8.445/10",
    },
    bullets: [],
    stack: [],
  },
  {
    role: { es: "Higher Secondary (Class XII)", en: "Higher Secondary (Class XII)" },
    company: "Dr. Natarajan Matric Hr. Sec. School",
    period: { es: "2023", en: "2023" },
    location: { es: "State Board", en: "State Board" },
    summary: {
      es: "Score: 80.5 %",
      en: "Score: 80.5 %",
    },
    bullets: [],
    stack: [],
  },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const testimonials: Array<{
  quote: Localised;
  name: string;
  title: Localised;
}> = [
  {
    quote: {
      es: "Janarthanan es un desarrollador excepcional. Siempre entrega código limpio y contribuye de manera proactiva al diseño del proyecto.",
      en: "Janarthanan is an exceptional developer. He consistently delivers clean code and proactively contributes to project design."
    },
    name: "Jane Doe",
    title: { es: "Tech Lead, Starvik Solution", en: "Tech Lead, Starvik Solution" }
  },
  {
    quote: {
      es: "Su habilidad para resolver problemas en el frontend y backend fue crucial durante su pasantía. Altamente recomendado.",
      en: "His ability to solve complex frontend and backend issues was crucial during his internship. Highly recommended."
    },
    name: "John Smith",
    title: { es: "Senior Engineer, NeuraGlobal", en: "Senior Engineer, NeuraGlobal" }
  }
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const extracurriculars: Array<{
  role: Localised;
  organization: string;
  period: Localised;
  desc: Localised;
}> = [
  {
    role: { es: "Líder Técnico", en: "Technical Lead" },
    organization: "Google Developer Student Clubs (GDSC)",
    period: { es: "2024 - Presente", en: "2024 - Present" },
    desc: {
      es: "Organización de talleres técnicos y mentoría a más de 50 estudiantes en desarrollo web y Flutter.",
      en: "Organized technical workshops and mentored over 50 students in web development and Flutter."
    }
  },
  {
    role: { es: "Miembro Activo", en: "Active Member" },
    organization: "IEEE Student Branch",
    period: { es: "2023 - Presente", en: "2023 - Present" },
    desc: {
      es: "Participación en hackathons y seminarios sobre tecnologías emergentes.",
      en: "Participated in hackathons and seminars focusing on emerging technologies."
    }
  }
];

const publications: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
  {
    role: { es: "A Comprehensive Study of AI Applications in Kidney Disease", en: "A Comprehensive Study of AI Applications in Kidney Disease" },
    company: "ICCIS 3.0",
    period: { es: "Septiembre 2025", en: "September 2025" },
    location: { es: "Chennai, India", en: "Chennai, India" },
    summary: {
      es: "Published in the Proceedings of the Third International Conference on Cyber & Information Security (ICCIS 3.0).",
      en: "Published in the Proceedings of the Third International Conference on Cyber & Information Security (ICCIS 3.0).",
    },
    bullets: [
      {
        es: "Organized by the PG Department of Data Science, Dwaraka Doss Goverdhan Doss Vaishnav College.",
        en: "Organized by the PG Department of Data Science, Dwaraka Doss Goverdhan Doss Vaishnav College.",
      },
      {
        es: "ISBN: 978-93-94412-34-7",
        en: "ISBN: 978-93-94412-34-7",
      }
    ],
    stack: ["Artificial Intelligence", "Research", "Healthcare"],
  },
];

const services: Array<{
  title: Localised;
  desc: Localised;
  icon: React.ReactNode;
}> = [
  {
    title: { es: "Desarrollo Full Stack", en: "Full Stack Development" },
    desc: { es: "Creación de aplicaciones web responsivas y escalables usando tecnologías modernas como React, Next.js, Flask y bases de datos relacionales.", en: "Building responsive, scalable web applications using modern technologies like React, Next.js, Flask, and relational databases." },
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
    ),
  },
  {
    title: { es: "Desarrollo Móvil", en: "Mobile App Development" },
    desc: { es: "Desarrollo de aplicaciones multiplataforma elegantes y de alto rendimiento para iOS y Android usando Flutter y Dart.", en: "Developing elegant, high-performance cross-platform mobile applications for iOS and Android using Flutter and Dart." },
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
    ),
  },
  {
    title: { es: "IA y Machine Learning", en: "AI & Machine Learning" },
    desc: { es: "Integración de características inteligentes, análisis de datos y modelos predictivos para resolver problemas del mundo real.", en: "Integrating intelligent features, data analysis, and predictive models to solve real-world problems." },
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
    ),
  },
];

const certifications: Array<{
  title: Localised;
  issuer: string;
  url: string;
}> = [
  {
    title: { es: "Certificado de Experiencia (Starvik)", en: "Work Experience Certificate (Starvik)" },
    issuer: "Starvik Solution Pvt Ltd",
    url: "https://drive.google.com/file/d/1vKZOhTlWNUED2uZn-hiZbyHcxECY89ac/view?usp=sharing",
  },
  {
    title: { es: "Certificado de Experiencia (NeuraGlobal)", en: "Work Experience Certificate (NeuraGlobal)" },
    issuer: "NeuraGlobal",
    url: "https://drive.google.com/file/d/12RAcERrRLzKnFxccdTjIxlwUYuCJn8og/view?usp=sharing",
  },
  {
    title: { es: "Certificado de Pasantía (NeuraGlobal)", en: "Internship Certificate (NeuraGlobal)" },
    issuer: "NeuraGlobal",
    url: "https://drive.google.com/file/d/1Ck1yDUHHw-_tdB0_rtUbTGv1TID-avZX/view?usp=sharing",
  },
  {
    title: { es: "Certificado de IBM Cloud e IA", en: "IBM Cloud and AI Certificate" },
    issuer: "Edunet Foundation",
    url: "https://drive.google.com/file/d/1k1cUnhRpOLbEhJC49ClVrAxweFuF4vdX/view?usp=sharing",
  },
];

const awards: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
  {
    role: { es: "Tesorero, Club Estudiantil IDC-AMECT", en: "Treasurer, IDC-AMECT Student Club" },
    company: "Annai Mira College of Engineering and Technology",
    period: { es: "Club Estudiantil", en: "Student Leadership" },
    location: { es: "Vellore, India", en: "Vellore, India" },
    summary: {
      es: "Gestión de planificación financiera y presupuestos apoyando la organización de eventos técnicos y actividades estudiantiles.",
      en: "Managed financial planning and budgeting while supporting the organization of technical events and student activities.",
    },
    bullets: [],
    stack: ["Leadership", "Event Management", "Budgeting"],
  },
  {
    role: { es: "Participante — Hackathons de Innovación", en: "Hackathon Participant — National & Inter-College" },
    company: "SIH · MSME Idea Hackathon 4.0 & 5.0 · IDC Nexus",
    period: { es: "2024 – 2026", en: "2024 – 2026" },
    location: { es: "India", en: "India" },
    summary: {
      es: "Desarrollo colaborativo de soluciones tecnológicas e ideas innovadoras en hackathons nacionales e interuniversitarios.",
      en: "Collaborated in teams to design and build innovative technology-driven solutions across national and inter-college hackathons.",
    },
    bullets: [
      {
        es: "Smart India Hackathon (SIH): Desarrollo de soluciones tecnológicas innovadoras para problemas del mundo real a nivel interuniversitario.",
        en: "Smart India Hackathon (SIH): Participated in the inter-college level hackathon, developing innovative technology solutions to real-world problems.",
      },
      {
        es: "MSME Idea Hackathon 4.0 & 5.0: Presentación de ideas tecnológicas y de emprendimiento en el reto nacional de innovación.",
        en: "MSME Idea Hackathon 4.0 & 5.0: Participated in the national innovation challenge by presenting startup and technology-driven ideas.",
      },
      {
        es: "IDC Nexus Hackathon: Colaboración en equipo para diseñar y desarrollar soluciones de software innovadoras en un entorno competitivo.",
        en: "IDC Nexus Hackathon: Collaborated in a team to design and develop innovative software solutions within a competitive environment.",
      },
    ],
    stack: ["Problem Solving", "Teamwork", "Full Stack", "AI / ML"],
  },
];

function pick<T>(loc: { es: T; en: T }, lang: Lang): T {
  return loc[lang];
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projectFilter, setProjectFilter] = useState<"All" | "Full Stack" | "AI / ML" | "Web">("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState<null | "sending" | "sent" | "mailto">(null);

  const filteredProjects =
    projectFilter === "All"
      ? projects
      : projects.filter((p) => p.category === projectFilter);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector<HTMLElement>(`[data-kb-section="${id}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#09090b] text-zinc-100 relative selection:bg-blue-500/30 selection:text-white">
        {/* Subtle ambient top glow */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(59,130,246,0.14),transparent)] z-0"
        />

        {/* Sticky Header */}
        <header className="sticky top-0 inset-x-0 z-50 bg-[#09090b]/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-50 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden />
              <span>Janarthanan P</span>
            </button>

            <NavBar />

            <div className="flex items-center gap-2">
              <a
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
              >
                Resume ↗
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  {mobileMenuOpen ? (
                    <path d="M18 6L6 18M6 6l12 12" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/10 bg-[#09090b]/95 backdrop-blur-md px-4 py-4 space-y-2">
              {[
                { id: "hero", label: t("nav.home") },
                { id: "about", label: t("nav.about") },
                { id: "project1", label: t("nav.project") },
                { id: "experience", label: t("nav.experience") },
                { id: "education", label: t("nav.education") },
                { id: "contact", label: t("nav.contact") },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-zinc-100 text-zinc-950 mt-2"
              >
                {t("hero.cv")} ↗
              </a>
            </div>
          )}
        </header>

        <main className="relative z-10">
          {/* 1. Hero (Single Column) */}
          <section
            data-kb-section="hero"
            className="max-w-3xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/15 flex-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="./profile.png"
                  alt="Janarthanan P"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {t("header.availability")}
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-50 leading-tight">
                  <HeroWord text="Janarthanan P" delay={80} />
                </h1>
                <p className="text-sm sm:text-base text-zinc-400 mt-1">
                  Aspiring Software Engineer · Full Stack &amp; Flutter Developer · Vellore, India
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-8">
              {t("hero.tagline")} Final-year Computer Science &amp; Engineering student with three internships, a published AI research paper, and production web &amp; mobile apps.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                  <path d="M14 3v5h5" />
                </svg>
                {t("hero.cv")}
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("project1")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-zinc-900 border border-white/10 text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                View Projects
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-zinc-900 border border-white/10 text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {t("hero.hire")}
              </button>
              <div className="flex items-center gap-2 sm:ml-auto">
                <a
                  href="https://www.linkedin.com/in/janarthanan-p-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/janarth-24"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </div>
            </div>
          </section>

          {/* 2. About & Metrics (Single Column) */}
          <section
            data-kb-section="about"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-white/10"
          >
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                {t("about.subtitle")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 mb-6">
                {t("about.title")}
              </h2>
            </Reveal>

            <Reveal delay={80} className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed mb-8">
              <p>{t("about.body1")}</p>
              <p>{t("about.body2")}</p>
              <p>{t("about.body3")}</p>
              <p>{t("about.body4")}</p>
            </Reveal>

            <Reveal delay={140} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { value: "8.445", label: "B.E. CGPA" },
                { value: "3", label: "Internships" },
                { value: "1", label: "Published Paper" },
                { value: "4+", label: "Projects Built" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-zinc-900/70 border border-white/10 p-4"
                >
                  <p className="text-xl sm:text-2xl font-bold text-zinc-50">{stat.value}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </Reveal>
          </section>

          {/* 3. Skills & Capabilities (Single Column) */}
          <section
            data-kb-section="stack"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-white/10"
          >
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                Technical Stack
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 mb-6">
                {t("stack.title")}
              </h2>
            </Reveal>

            <Reveal delay={80} className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-6 mb-6">
              <div className="flex flex-wrap gap-2">
                {SKILLS_FLAT.map((s) => (
                  <span
                    key={s.slug}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-white/10 text-xs sm:text-sm text-zinc-200"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style={{ color: `#${s.hex}` }} aria-hidden>
                      <path d={s.path} />
                    </svg>
                    {s.title}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="space-y-3" data-kb-section="services">
              {services.map((svc, idx) => (
                <Reveal
                  key={`svc-${idx}`}
                  delay={idx * 60}
                  className="rounded-2xl bg-zinc-900/50 border border-white/10 p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-300 flex items-center justify-center flex-none">
                    {svc.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {pick(svc.title, lang)}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                      {pick(svc.desc, lang)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 4. Projects (Single Column with Images + APK Link) */}
          <section
            data-kb-section="project1"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                  {t("projects.kicker")}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                  Selected Projects
                </h2>
              </Reveal>

              <div className="flex flex-wrap gap-2">
                {(["All", "Full Stack", "AI / ML", "Web"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      projectFilter === cat
                        ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                        : "bg-zinc-900 text-zinc-300 border-white/10 hover:border-white/25"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              {filteredProjects.map((p, idx) => (
                <Reveal
                  key={p.num}
                  delay={idx * 70}
                  as="article"
                  className="rounded-2xl bg-zinc-900/60 border border-white/10 overflow-hidden hover:border-white/20 transition-colors group"
                >
                  {/* Project Preview Image */}
                  {p.media && p.media[0] && (
                    <div
                      className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-zinc-950 cursor-pointer"
                      onClick={() => setActiveProject(p)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.media[0]}
                        alt={pick(p.name, lang)}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-950/85 backdrop-blur-sm border border-white/10 text-zinc-200">
                          {p.num} · {p.category}
                        </span>
                        {p.num === "01" && (
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-blue-500/90 text-white">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="p-5 sm:p-7" data-kb-section={p.section}>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-50 mb-2">
                      {pick(p.name, lang)}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-5">
                      {pick(p.desc, lang)}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-xs bg-zinc-950 border border-white/10 text-zinc-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setActiveProject(p)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-colors cursor-pointer"
                      >
                        {t("projects.viewMore")} →
                      </button>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-zinc-950 border border-white/10 text-zinc-200 hover:border-white/25 transition-colors"
                        >
                          Live Demo ↗
                        </a>
                      )}
                      {p.apk && (
                        <a
                          href={p.apk}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                        >
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <rect x="7" y="2" width="10" height="20" rx="2" />
                            <path d="M12 18h.01" />
                          </svg>
                          Android APK / Mobile ↗
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-zinc-950 border border-white/10 text-zinc-200 hover:border-white/25 transition-colors"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 5. Experience (Single Column) */}
          <section
            data-kb-section="experience"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-white/10"
          >
            <Reveal className="mb-8">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                {t("experience.subtitle")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                {t("experience.title")}
              </h2>
            </Reveal>

            <div className="space-y-5">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 70}
                  as="article"
                  className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-7"
                >
                  <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-zinc-50">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        {exp.company} · {pick(exp.location, lang)}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-300 px-2.5 py-1 rounded-full border border-white/10 bg-zinc-950 self-start whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <ul className="space-y-2 mb-4 text-sm text-zinc-300">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5 leading-relaxed">
                        <span className="mt-2 flex-none w-1.5 h-1.5 rounded-full bg-blue-400" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span key={s} className="px-2.5 py-0.5 rounded-md text-xs bg-zinc-950 border border-white/10 text-zinc-300">
                          {s}
                        </span>
                      ))}
                    </div>
                    {exp.certificates && exp.certificates.length > 0 && (
                      <div className="flex flex-wrap gap-3">
                        {exp.certificates.map((cert, i) => (
                          <a
                            key={i}
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-blue-400 hover:underline"
                          >
                            {pick(cert.label, lang)} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 6. Education & Certifications (Single Column) */}
          <section
            data-kb-section="education"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-white/10"
          >
            <Reveal className="mb-8">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                {t("education.subtitle")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                {t("education.title")} &amp; {t("certifications.title")}
              </h2>
            </Reveal>

            <div className="space-y-4 mb-8">
              {education.map((edu, idx) => (
                <Reveal
                  key={`edu-${idx}`}
                  delay={idx * 70}
                  className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-zinc-50">
                        {pick(edu.role, lang)}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-0.5">{edu.company}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-300 px-2.5 py-1 rounded-full border border-white/10 bg-zinc-950 self-start">
                      {pick(edu.period, lang)}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 mt-3">{pick(edu.summary, lang)}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-6" data-kb-section="certifications">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
                Verified Certificates
              </h3>
              <div className="space-y-2.5">
                {certifications.map((cert, i) => (
                  <a
                    key={i}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-zinc-950 border border-white/10 hover:border-white/25 transition-colors group"
                  >
                    <div>
                      <p className="text-sm font-medium text-zinc-100 group-hover:text-blue-400 transition-colors">
                        {pick(cert.title, lang)}
                      </p>
                      <p className="text-xs text-zinc-400">{cert.issuer}</p>
                    </div>
                    <span className="text-xs text-zinc-400">↗</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </section>

          {/* 7. Publications & Achievements (Single Column) */}
          <section
            data-kb-section="publications"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-white/10"
          >
            <Reveal className="mb-8">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                Research &amp; Recognition
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                Publications &amp; Achievements
              </h2>
            </Reveal>

            <div className="space-y-5" data-kb-section="awards">
              {publications.map((pub, idx) => (
                <Reveal
                  key={`pub-${idx}`}
                  className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-7"
                >
                  <span className="inline-block text-[11px] uppercase tracking-wider text-blue-300 border border-blue-400/30 bg-blue-500/10 rounded-full px-2.5 py-0.5 mb-3">
                    Published Paper · {pub.company}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-50 mb-2">
                    {pick(pub.role, lang)}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-3">
                    {pick(pub.summary, lang)}
                  </p>
                  <ul className="space-y-1.5 text-sm text-zinc-300 mb-4">
                    {pub.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 flex-none" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {pub.stack.map((s) => (
                      <span key={s} className="px-2.5 py-0.5 rounded-md text-xs bg-zinc-950 border border-white/10 text-zinc-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}

              {awards.map((aw, idx) => (
                <Reveal
                  key={`aw-${idx}`}
                  delay={idx * 70}
                  className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-zinc-50">
                        {pick(aw.role, lang)}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">{aw.company}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">{pick(aw.period, lang)}</span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{pick(aw.summary, lang)}</p>
                  {aw.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                      {aw.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-400 flex-none" />
                          <span>{pick(b, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </div>
          </section>

          {/* 8. Activity & GitHub Repositories (Single Column) */}
          <div className="border-b border-white/10">
            <SocialFeed />
          </div>

          {/* 9. Contact (Single Column) */}
          <section
            data-kb-section="contact"
            className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16"
          >
            <Reveal className="mb-8">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                Get in touch
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                Let&apos;s Connect
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Have a question, project idea, or software/internship opportunity? Reach out directly or send a message below.
              </p>
            </Reveal>

            <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-5 sm:p-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <a
                  href={`mailto:${EMAIL}`}
                  className="p-3.5 rounded-xl bg-zinc-950 border border-white/10 hover:border-white/25 transition-colors"
                >
                  <p className="text-xs text-zinc-400">Email</p>
                  <p className="text-zinc-100 font-medium mt-0.5 truncate">{EMAIL}</p>
                </a>
                <a
                  href="tel:+919489326089"
                  className="p-3.5 rounded-xl bg-zinc-950 border border-white/10 hover:border-white/25 transition-colors"
                >
                  <p className="text-xs text-zinc-400">Phone</p>
                  <p className="text-zinc-100 font-medium mt-0.5">+91 94893 26089</p>
                </a>
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-white/10">
                  <p className="text-xs text-zinc-400">Location</p>
                  <p className="text-zinc-100 font-medium mt-0.5">Vellore, India</p>
                </div>
              </div>

              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const formData = new FormData(form);
                  const name = String(formData.get("name") || "").trim();
                  const email = String(formData.get("email") || "").trim();
                  const subject = String(formData.get("subject") || "").trim();
                  const message = String(formData.get("message") || "").trim();
                  setContactStatus("sending");
                  try {
                    const pbUrl = process.env.NEXT_PUBLIC_POCKETBASE_URL;
                    if (pbUrl) {
                      const PocketBase = (await import("pocketbase")).default;
                      const pb = new PocketBase(pbUrl);
                      await pb.collection("contacts").create({ name, email, subject, message }, { requestKey: null });
                      setContactStatus("sent");
                      form.reset();
                      return;
                    }
                  } catch {
                    // Fall back to mailto
                  }
                  const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
                  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
                  setContactStatus("mailto");
                  form.reset();
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-400"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-400"
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-400"
                />
                <textarea
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={4}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-400 resize-none"
                />
                {contactStatus === "sent" && (
                  <p className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                    Message sent successfully! I&apos;ll get back to you soon.
                  </p>
                )}
                {contactStatus === "mailto" && (
                  <p className="text-sm text-blue-300 bg-blue-500/10 border border-blue-400/20 rounded-xl px-4 py-2.5">
                    Opening your email app to send the message directly to {EMAIL}.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="w-full bg-zinc-100 hover:bg-white disabled:opacity-60 text-zinc-950 font-semibold text-sm py-3 rounded-xl transition-colors cursor-pointer"
                >
                  {contactStatus === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </section>

          {/* 10. Footer */}
          <footer className="border-t border-white/10 bg-[#09090b]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-zinc-100">Janarthanan P</p>
                <p className="text-xs text-zinc-400 mt-1">
                  © {new Date().getFullYear()} · Built with Next.js &amp; Tailwind CSS
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-zinc-100 cursor-pointer">
                  Top
                </button>
                <a href="./resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-100">
                  Resume
                </a>
                <a href="https://github.com/janarth-24" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-100">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/janarthanan-p-/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-100">
                  LinkedIn
                </a>
                <CopyEmail email={EMAIL} className="hover:text-zinc-100 cursor-pointer">
                  <span>Copy Email</span>
                </CopyEmail>
              </div>
            </div>
          </footer>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
