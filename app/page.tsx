"use client";

import { useState } from "react";
import FuturisticHero3D from "@/components/FuturisticHero3D";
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

const SKILL_CATEGORIES = [
  {
    "title": "Programming",
    "accent": "from-cyan-400 to-blue-500",
    "items": [
      "Python",
      "Java",
      "C",
      "C++"
    ]
  },
  {
    "title": "Frontend & Mobile",
    "accent": "from-blue-400 to-indigo-500",
    "items": [
      "React",
      "TypeScript",
      "Next.js",
      "Flutter",
      "Dart",
      "HTML5",
      "CSS3",
      "Bootstrap"
    ]
  },
  {
    "title": "Backend & APIs",
    "accent": "from-violet-400 to-purple-500",
    "items": [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Firebase",
      "Supabase"
    ]
  },
  {
    "title": "Databases & Tools",
    "accent": "from-emerald-400 to-cyan-500",
    "items": [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Git",
      "GitHub",
      "Docker"
    ]
  }
] as const;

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
        <header className="sticky top-0 inset-x-0 z-50 bg-[#04060d]/75 backdrop-blur-md border-b border-cyan-500/15">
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
                { id: "hero", label: t("nav.home") },
                { id: "about", label: t("nav.about") },
                { id: "stack", label: "Skills" },
                { id: "project1", label: t("nav.project") },
                { id: "experience", label: t("nav.experience") },
                { id: "contact", label: t("nav.contact") },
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
                {t("hero.cv")} ↗
              </a>
            </div>
          )}
        </header>

        <main className="relative z-10">
          {/* 1. FUTURISTIC HERO */}
          <section
            data-kb-section="hero"
            className="lg:min-h-[calc(100vh-4rem)] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:py-12 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12"
          >
            <div className="w-full lg:w-7/12 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                {t("header.availability")}
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.98] text-white">
                <span className="block text-slate-300 text-sm sm:text-lg font-mono font-normal tracking-widest uppercase mb-3">
                  {t("hero.greeting")}
                </span>
                <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                  Janarthanan P
                </span>
              </h1>

              <p className="text-sm sm:text-lg font-semibold text-cyan-300/95 tracking-wide">
                Software Developer <span className="text-violet-400">|</span> Full Stack <span className="text-violet-400">|</span> Python &amp; Flutter
              </p>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Final-year Computer Science &amp; Engineering student crafting scalable web platforms, Flutter mobile apps, and AI-driven systems with clean architecture.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("project1")}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:brightness-110 transition-all cursor-pointer"
                >
                  View Projects
                  <span aria-hidden>→</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl text-sm font-semibold bg-slate-900/80 border border-cyan-400/30 text-cyan-100 hover:border-cyan-300 hover:bg-cyan-500/10 transition-all cursor-pointer"
                >
                  {t("hero.hire")}
                </button>

                <a
                  href="./resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-slate-900/70 border border-white/10 text-slate-200 hover:border-white/30 transition-all"
                >
                  {t("hero.cv")} ↗
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/janarth-24"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/janarthanan-p-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <span className="hidden sm:inline-block h-5 w-px bg-white/10 mx-1" aria-hidden />
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-slate-400">
                  <span className="px-2.5 py-1 rounded-md bg-slate-900/60 border border-white/10">React</span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-900/60 border border-white/10">Python</span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-900/60 border border-white/10">Flutter</span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-900/60 border border-white/10">FastAPI</span>
                </div>
              </div>
            </div>

            {/* 3D Animated Digital Cyber Sphere */}
            <div className="w-full lg:w-5/12 h-[270px] sm:h-[360px] lg:h-[460px] relative">
              <div
                aria-hidden
                className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-violet-600/20 blur-3xl pointer-events-none"
              />
              <FuturisticHero3D />
            </div>
          </section>

          {/* 2. ABOUT (Futuristic Split-Screen) */}
          <section
            data-kb-section="about"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Visual Card */}
              <Reveal className="lg:col-span-5">
                <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/50 via-blue-500/25 to-violet-500/50 shadow-[0_0_40px_rgba(56,189,248,0.12)]">
                  <div className="rounded-2xl bg-[#070b18] p-5 space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-white/10 pb-3">
                      <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 text-cyan-300">developer.profile</span>
                      </span>
                      <span>v2026</span>
                    </div>

                    <div className="relative aspect-[4/4] rounded-xl overflow-hidden border border-white/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="./profile.png"
                        alt="Janarthanan P"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#04060d] via-[#04060d]/80 to-transparent">
                        <p className="text-sm font-bold text-white">Janarthanan P</p>
                        <p className="text-xs text-cyan-300">B.E. CSE (2027) · Anna University · CGPA 8.445/10</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Right Bio & Metrics */}
              <div className="lg:col-span-7 space-y-6">
                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
                    {t("about.subtitle")}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    {t("about.title")}
                  </h2>
                </Reveal>

                <Reveal delay={80} className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  <p>{t("about.body1")}</p>
                  <p>{t("about.body2")}</p>
                  <p>{t("about.body3")}</p>
                  <p>{t("about.body4")}</p>
                </Reveal>

                <Reveal delay={140} className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { value: "8.445", label: "B.E. CGPA" },
                    { value: "3", label: "Internships" },
                    { value: "1", label: "Published Paper" },
                    { value: "4+", label: "Projects Built" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-slate-900/70 border border-cyan-500/20 p-4 hover:border-cyan-400/50 transition-colors"
                    >
                      <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                        {stat.value}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
          </section>

          {/* 3. SKILLS (Floating Tech Icons + Categorized Cards) */}
          <section
            data-kb-section="stack"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
          >
            <Reveal className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
                Core Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {t("stack.title")}
              </h2>
            </Reveal>

            {/* Interactive Floating Icons */}
            <div className="flex flex-wrap gap-3 mb-10">
              {SKILLS_FLAT.map((s, idx) => (
                <div
                  key={s.slug}
                  style={{ animationDelay: `${(idx % 5) * 0.45}s` }}
                  className="float-icon inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all text-xs sm:text-sm text-slate-200"
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" style={{ color: `#${s.hex}` }} aria-hidden>
                    <path d={s.path} />
                  </svg>
                  <span>{s.title}</span>
                </div>
              ))}
            </div>

            {/* Categorized Skill Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-kb-section="services">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <Reveal
                  key={cat.title}
                  delay={idx * 80}
                  className="rounded-2xl bg-slate-900/60 border border-white/10 p-6 hover:border-cyan-400/40 transition-all group"
                >
                  <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${cat.accent} mb-4`} />
                  <h3 className="text-base font-bold text-white mb-4">{cat.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs bg-[#04060d] border border-white/10 text-slate-300 group-hover:border-cyan-500/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 4. PROJECTS (Large Interactive Cards with Images, Hover Glow & APK) */}
          <section
            data-kb-section="project1"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
                  {t("projects.kicker")}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Featured Projects
                </h2>
              </Reveal>

              <div className="flex flex-wrap gap-2">
                {(["All", "Full Stack", "AI / ML", "Web"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      projectFilter === cat
                        ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white border-transparent shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                        : "bg-slate-900/70 text-slate-300 border-white/10 hover:border-cyan-400/40"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {filteredProjects.map((p, idx) => (
                <Reveal
                  key={p.num}
                  delay={idx * 80}
                  as="article"
                  className={`rounded-2xl bg-[#070b18]/90 border border-white/10 overflow-hidden hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.14)] transition-all duration-300 group flex flex-col justify-between ${
                    p.num === "01" && projectFilter === "All" ? "lg:col-span-2" : ""
                  }`}
                >
                  <div>
                    {p.media && p.media[0] && (
                      <div
                        className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#04060d] cursor-pointer"
                        onClick={() => setActiveProject(p)}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.media[0]}
                          alt={pick(p.name, lang)}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070b18] via-transparent to-transparent opacity-60" />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#04060d]/85 backdrop-blur-sm border border-cyan-400/30 text-cyan-300">
                            {p.num} · {p.category}
                          </span>
                          {p.num === "01" && (
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white">
                              Featured
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="p-6 sm:p-8" data-kb-section={p.section}>
                      {(!p.media || p.media.length === 0) && (
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#04060d] border border-cyan-400/30 text-cyan-300">
                            {p.num} · {p.category}
                          </span>
                          {p.num === "01" && (
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white">
                              Featured
                            </span>
                          )}
                        </div>
                      )}
                      <h3 className="text-2xl font-bold tracking-tight text-white mb-2 group-hover:text-cyan-200 transition-colors">
                        {pick(p.name, lang)}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                        {pick(p.desc, lang)}
                      </p>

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

                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      {t("projects.viewMore")} →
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

          {/* 5. EXPERIENCE (Modern Animated Timeline) */}
          <section
            data-kb-section="experience"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
          >
            <Reveal className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">
                {t("experience.subtitle")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {t("experience.title")}
              </h2>
            </Reveal>

            <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[7px] sm:before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-violet-600">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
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
                      <h3 className="text-lg sm:text-xl font-bold text-white">{pick(exp.role, lang)}</h3>
                      <p className="text-sm text-cyan-300/90 mt-0.5">
                        {exp.company} · {pick(exp.location, lang)}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-300 px-3 py-1 rounded-full border border-white/10 bg-[#04060d] self-start whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <ul className="space-y-2 mb-4 text-sm text-slate-300">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5 leading-relaxed">
                        <span className="mt-2 flex-none w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span key={s} className="px-2.5 py-0.5 rounded-md text-xs bg-[#04060d] border border-white/10 text-slate-300">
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
                            className="text-xs font-medium text-cyan-300 hover:underline"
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

          {/* 6. EDUCATION, RESEARCH & CREDENTIALS */}
          <section
            data-kb-section="education"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
          >
            <Reveal className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 mb-2">
                {t("education.subtitle")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {t("education.title")}{" & "}Research
              </h2>
            </Reveal>

            {/* Education Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {education.map((edu, idx) => (
                <Reveal
                  key={`edu-${idx}`}
                  delay={idx * 70}
                  className="rounded-2xl bg-[#070b18]/90 border border-white/10 p-6 hover:border-violet-400/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-white">{pick(edu.role, lang)}</h3>
                      <span className="font-mono text-xs text-cyan-300 whitespace-nowrap">{pick(edu.period, lang)}</span>
                    </div>
                    <p className="text-sm text-slate-400">{edu.company}</p>
                  </div>
                  <p className="text-sm text-slate-200 mt-4 pt-3 border-t border-white/10 font-medium">
                    {pick(edu.summary, lang)}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Research, Leadership & Certificates Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {publications.map((pub, idx) => (
                <Reveal
                  key={`pub-${idx}`}
                  className="rounded-2xl bg-[#070b18]/90 border border-violet-500/30 p-6 flex flex-col justify-between"
                  data-kb-section="publications"
                >
                  <div>
                    <span className="inline-block text-[10px] uppercase tracking-wider text-violet-300 border border-violet-400/30 bg-violet-500/10 rounded-full px-2.5 py-0.5 mb-3">
                      Published Paper · {pub.company}
                    </span>
                    <h3 className="text-base font-bold text-white mb-2">{pick(pub.role, lang)}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">{pick(pub.summary, lang)}</p>
                  </div>
                  <p className="text-xs font-mono text-cyan-300 pt-3 border-t border-white/10">
                    ISBN: 978-93-94412-34-7
                  </p>
                </Reveal>
              ))}

              <Reveal className="rounded-2xl bg-[#070b18]/90 border border-white/10 p-6" data-kb-section="awards">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 mb-4">
                  Leadership &amp; Hackathons
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  {awards.map((aw, idx) => (
                    <div key={idx} className="pb-3 border-b border-white/10 last:border-none last:pb-0">
                      <p className="font-semibold text-white">{pick(aw.role, lang)}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{aw.company}</p>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{pick(aw.summary, lang)}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="rounded-2xl bg-[#070b18]/90 border border-white/10 p-6" data-kb-section="certifications">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 mb-4">
                  Verified Certificates
                </h3>
                <div className="space-y-2.5">
                  {certifications.map((cert, i) => (
                    <a
                      key={i}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#04060d] border border-white/10 hover:border-cyan-400/40 transition-colors text-xs"
                    >
                      <span className="font-medium text-slate-200">{pick(cert.title, lang)}</span>
                      <span className="text-cyan-300">↗</span>
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* 6. GITHUB & LINKEDIN ACTIVITY */}
          <div className="border-t border-white/10">
            <SocialFeed />
          </div>

          {/* 7. FUTURISTIC CONTACT SECTION */}
          <section
            data-kb-section="contact"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
          >
            <div className="rounded-3xl overflow-hidden border border-cyan-500/25 bg-[#070b18]/90 shadow-[0_0_50px_rgba(34,211,238,0.1)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 bg-gradient-to-br from-cyan-600/90 via-blue-700/90 to-violet-800/90 p-8 sm:p-10 text-white flex flex-col justify-between gap-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-200 mb-2">
                    Let&apos;s Collaborate
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                    Build Something Extraordinary
                  </h2>
                  <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                    Open to Software Developer, Full Stack, Python, and Flutter opportunities. Let&apos;s connect and create impactful products.
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:underline break-all">
                    <span className="px-2 py-1 rounded bg-white/15 font-mono text-xs">EMAIL</span>
                    <span>{EMAIL}</span>
                  </a>
                  <a href="tel:+919489326089" className="flex items-center gap-3 hover:underline">
                    <span className="px-2 py-1 rounded bg-white/15 font-mono text-xs">PHONE</span>
                    <span>+91 94893 26089</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded bg-white/15 font-mono text-xs">BASE</span>
                    <span>Vellore, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10">
                <h3 className="text-xl font-bold text-white mb-6">Send a Direct Message</h3>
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
                      className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  <textarea
                    name="message"
                    placeholder="Tell me about your project or role..."
                    required
                    rows={4}
                    className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                  />
                  {contactStatus === "sent" && (
                    <p className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                      Message sent successfully! I&apos;ll get back to you soon.
                    </p>
                  )}
                  {contactStatus === "mailto" && (
                    <p className="text-sm text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-xl px-4 py-2.5">
                      Opening your email app to send the message directly to {EMAIL}.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={contactStatus === "sending"}
                    className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(34,211,238,0.25)] cursor-pointer"
                  >
                    {contactStatus === "sending" ? "Sending..." : "Send Message →"}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-white/10 bg-[#04060d]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <p>© {new Date().getFullYear()} Janarthanan P · Built with Next.js, Tailwind CSS &amp; React Three Fiber</p>
              <div className="flex items-center gap-5">
                <a href="./resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">Resume</a>
                <a href="https://github.com/janarth-24" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">GitHub</a>
                <a href="https://www.linkedin.com/in/janarthanan-p-/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">LinkedIn</a>
                <CopyEmail email={EMAIL} className="hover:text-cyan-300 cursor-pointer">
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
