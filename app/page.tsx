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

export default function Home() {
  const { t, lang } = useLanguage();
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projectFilter, setProjectFilter] = useState<"All" | "Full Stack" | "AI / ML" | "Web">("All");
  const [contactStatus, setContactStatus] = useState<null | "sending" | "sent" | "mailto">(null);

  const filteredProjects =
    projectFilter === "All"
      ? projects
      : projects.filter((p) => p.category === projectFilter);

  return (
    <>
      <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. */}
        {!isMobile && (
          <div className="fixed inset-0 z-0">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-4 flex items-center justify-between bg-ink-0/60 backdrop-blur-md border-b border-white/5 pointer-events-auto">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-50 whitespace-nowrap cursor-pointer"
            >
              Janarthanan P
            </button>
            <span className="hidden lg:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <NavBar />
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-ice-50 transition-colors"
          >
            Resume ↗
          </a>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-14 pt-20 pb-10 max-w-6xl mx-auto"
          >
            {isMobile && (
              <div className="w-full h-[32vh] mt-4 mb-2 pointer-events-auto">
                <FrozenKeyboard mobile />
              </div>
            )}
            <div className="max-w-2xl">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-4 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-5xl sm:text-7xl md:text-[5.25rem] font-bold tracking-tight text-ice-50 leading-[0.95]">
                <HeroWord text="Janarthanan P" delay={120} />
              </h1>
              <p
                className="mt-6 text-base sm:text-lg text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "420ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-8 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "620ms" }}
              >
                <a
                  href={lang === "en" ? "./cv_en.pdf" : "./cv.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5" />
                  </svg>
                  {t("hero.cv")}
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>('[data-kb-section="project1"]')
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  View Projects
                </button>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>('[data-kb-section="contact"]')
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                <div className="basis-full h-0 md:hidden" aria-hidden />
                <a
                  href="https://www.linkedin.com/in/janarthanan-p-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/janarth-24"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </div>
            </div>

            <div
              className="mt-12 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "820ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Bento About & Technical Stack */}
          <section
            data-kb-section="about"
            className="relative py-20 px-6 sm:px-10 md:px-14"
          >
            <div className="max-w-6xl mx-auto">
              <Reveal className="mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-ice-400 mb-2">
                  {t("about.subtitle")}
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-ice-50">
                  {t("about.title")}
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pointer-events-auto">
                {/* Bio Card */}
                <Reveal className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between gap-6">
                  <div className="space-y-4 text-ice-200 text-sm sm:text-base leading-relaxed">
                    <p>{t("about.body1")}</p>
                    <p>{t("about.body2")}</p>
                    <p>{t("about.body3")}</p>
                    <p>{t("about.body4")}</p>
                  </div>

                  {/* Key Metrics Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                      <p className="text-xl font-bold text-ice-50">8.445</p>
                      <p className="text-[11px] text-ice-400 mt-0.5">B.E. CGPA</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                      <p className="text-xl font-bold text-ice-50">3</p>
                      <p className="text-[11px] text-ice-400 mt-0.5">Internships</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                      <p className="text-xl font-bold text-ice-50">1</p>
                      <p className="text-[11px] text-ice-400 mt-0.5">Published Paper</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                      <p className="text-xl font-bold text-ice-50">4+</p>
                      <p className="text-[11px] text-ice-400 mt-0.5">Projects Built</p>
                    </div>
                  </div>
                </Reveal>

                {/* Portrait & Core Stack Card */}
                <div className="lg:col-span-5 flex flex-col gap-5" data-kb-section="stack">
                  <Reveal delay={100} className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-sm flex items-center gap-5">
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 flex-none rounded-xl overflow-hidden border border-white/15 group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="./profile.png"
                        alt="Janarthanan P"
                        className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-ice-50">Janarthanan P</p>
                      <p className="text-xs text-ice-300 mt-1">B.E. Computer Science &amp; Engineering (2027)</p>
                      <p className="text-xs text-ice-400 mt-1">Vellore, Tamil Nadu, India</p>
                      <a
                        href="./resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-3 text-xs font-medium text-blue-300 hover:underline"
                      >
                        View Full Resume ↗
                      </a>
                    </div>
                  </Reveal>

                  <Reveal delay={180} className="flex-1 rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-ice-200">
                        {t("stack.title")}
                      </h3>
                      <span className="text-[11px] font-mono text-ice-400">{SKILLS_FLAT.length} tools</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SKILLS_FLAT.map((s) => (
                        <span
                          key={s.slug}
                          data-cursor="hover"
                          className="frost-chip inline-flex items-center gap-1.5"
                        >
                          <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style={{ color: `#${s.hex}` }} aria-hidden>
                            <path d={s.path} />
                          </svg>
                          {s.title}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* Services / Capabilities */}
          <section
            data-kb-section="services"
            className="relative py-16 px-6 sm:px-10 md:px-14"
          >
            <div className="max-w-6xl mx-auto">
              <Reveal className="mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-ice-400 mb-2">
                  {t("services.subtitle")}
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ice-50">
                  {t("services.title")}
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pointer-events-auto">
                {services.map((svc, idx) => (
                  <Reveal
                    key={`svc-${idx}`}
                    delay={idx * 90}
                    className="rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-7 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/20 text-blue-300 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                      {svc.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-ice-50 mb-2">
                      {pick(svc.title, lang)}
                    </h3>
                    <p className="text-ice-300 text-sm leading-relaxed">
                      {pick(svc.desc, lang)}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Projects Bento Grid */}
          <section
            data-kb-section="project1"
            className="relative py-20 px-6 sm:px-10 md:px-14"
          >
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-widest text-ice-400 mb-2">
                    {t("projects.kicker")}
                  </p>
                  <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ice-50">
                    Selected Projects
                  </h2>
                </Reveal>

                <div className="flex flex-wrap gap-2 pointer-events-auto">
                  {(["All", "Full Stack", "AI / ML", "Web"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProjectFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        projectFilter === cat
                          ? "bg-ice-50 text-ink-0 border-ice-50"
                          : "bg-white/[0.03] text-ice-300 border-white/10 hover:border-white/25"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pointer-events-auto">
                {filteredProjects.map((p, idx) => (
                  <Reveal
                    key={p.num}
                    delay={idx * 80}
                    as="article"
                    className={`rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 backdrop-blur-sm hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 flex flex-col justify-between ${
                      p.num === "01" && projectFilter === "All" ? "md:col-span-2" : ""
                    }`}
                  >
                    <div data-kb-section={p.section} data-kb-highlights={(p.highlights ?? []).join(",")}>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="font-mono text-xs text-ice-400">
                          {p.num} · {p.category}
                        </span>
                        {p.num === "01" && (
                          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/20">
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-ice-50 mb-3">
                        {pick(p.name, lang)}
                      </h3>
                      <p className="text-sm sm:text-base text-ice-300 leading-relaxed mb-5 max-w-2xl">
                        {pick(p.desc, lang)}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {p.stack.map((s) => (
                          <span key={s} data-cursor="hover" className="frost-chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setActiveProject(p)}
                        data-cursor="hover"
                        className="frost-btn frost-btn--primary !py-2 !px-4 text-xs"
                      >
                        {t("projects.viewMore")} →
                      </button>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="frost-btn !py-2 !px-4 text-xs"
                        >
                          Live Demo ↗
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="frost-btn !py-2 !px-4 text-xs"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Experience & Education Bento */}
          <section
            data-kb-section="experience"
            className="relative py-20 px-6 sm:px-10 md:px-14"
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 pointer-events-auto">
              {/* Experience Column */}
              <div className="lg:col-span-7 space-y-5">
                <Reveal className="mb-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-ice-400 mb-2">
                    {t("experience.subtitle")}
                  </p>
                  <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ice-50">
                    {t("experience.title")}
                  </h2>
                </Reveal>

                {experiences.map((exp, idx) => (
                  <Reveal
                    key={`${exp.company}-${idx}`}
                    delay={idx * 90}
                    as="article"
                    className="rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-6 sm:p-7 hover:bg-white/[0.05] transition-colors"
                  >
                    <header className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-ice-50">
                          {pick(exp.role, lang)}
                        </h3>
                        <p className="text-sm text-ice-400 mt-0.5">
                          {exp.company} · {pick(exp.location, lang)}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-ice-200 px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03]">
                        {pick(exp.period, lang)}
                      </span>
                    </header>

                    <ul className="space-y-2 mb-4 text-sm text-ice-200">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2.5 leading-relaxed">
                          <span className="mt-2 flex-none w-1.5 h-1.5 rounded-full bg-blue-400" />
                          <span>{pick(b, lang)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((s) => (
                          <span key={s} className="frost-chip">{s}</span>
                        ))}
                      </div>
                      {exp.certificates && exp.certificates.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.certificates.map((cert, i) => (
                            <a
                              key={i}
                              href={cert.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-medium text-blue-300 hover:underline"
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

              {/* Education & Certifications Column */}
              <div className="lg:col-span-5 space-y-5" data-kb-section="education">
                <Reveal className="mb-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-ice-400 mb-2">
                    {t("education.subtitle")}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ice-50">
                    {t("education.title")}
                  </h2>
                </Reveal>

                {education.map((edu, idx) => (
                  <Reveal
                    key={`edu-${idx}`}
                    delay={idx * 90}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-ice-50">
                        {pick(edu.role, lang)}
                      </h3>
                      <span className="font-mono text-xs text-ice-300">{pick(edu.period, lang)}</span>
                    </div>
                    <p className="text-sm text-ice-400 mt-1">{edu.company}</p>
                    <p className="text-sm text-ice-200 mt-2">{pick(edu.summary, lang)}</p>
                  </Reveal>
                ))}

                {/* Verified Certificates */}
                <Reveal delay={180} className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-sm" data-kb-section="certifications">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-ice-200 mb-4">
                    {t("certifications.title")}
                  </h3>
                  <div className="space-y-3">
                    {certifications.map((cert, i) => (
                      <a
                        key={i}
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition-colors group"
                      >
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-ice-100 group-hover:text-blue-300 transition-colors">
                            {pick(cert.title, lang)}
                          </p>
                          <p className="text-[11px] text-ice-400">{cert.issuer}</p>
                        </div>
                        <span className="text-xs text-ice-400">↗</span>
                      </a>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Leadership, Hackathons & Publications Bento */}
          <section
            data-kb-section="publications"
            className="relative py-16 px-6 sm:px-10 md:px-14"
          >
            <div className="max-w-6xl mx-auto">
              <Reveal className="mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-ice-400 mb-2">
                  Research &amp; Recognition
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ice-50">
                  Publications &amp; Achievements
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pointer-events-auto" data-kb-section="awards">
                {publications.map((pub, idx) => (
                  <Reveal
                    key={`pub-${idx}`}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[10px] uppercase tracking-widest text-blue-300 border border-blue-400/30 bg-blue-500/10 rounded-full px-2.5 py-0.5 mb-3">
                        Published Paper · {pub.company}
                      </span>
                      <h3 className="text-xl font-bold text-ice-50 mb-2">
                        {pick(pub.role, lang)}
                      </h3>
                      <p className="text-sm text-ice-300 leading-relaxed mb-4">
                        {pick(pub.summary, lang)}
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ice-200 mb-5">
                        {pub.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-none" />
                            <span>{pick(b, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {pub.stack.map((s) => (
                        <span key={s} className="frost-chip">{s}</span>
                      ))}
                    </div>
                  </Reveal>
                ))}

                <div className="space-y-5">
                  {awards.map((aw, idx) => (
                    <Reveal
                      key={`aw-${idx}`}
                      delay={idx * 90}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h3 className="text-base sm:text-lg font-bold text-ice-50">
                          {pick(aw.role, lang)}
                        </h3>
                        <span className="font-mono text-xs text-ice-400">{pick(aw.period, lang)}</span>
                      </div>
                      <p className="text-xs text-ice-400 mb-2">{aw.company}</p>
                      <p className="text-sm text-ice-200 leading-relaxed">{pick(aw.summary, lang)}</p>
                      {aw.bullets.length > 0 && (
                        <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-ice-300">
                          {aw.bullets.map((b, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ice-400 flex-none" />
                              <span>{pick(b, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Social / Activity Feed */}
          <SocialFeed />

          {/* Contact */}
          <section
            data-kb-section="contact"
            className="relative py-24 md:min-h-screen flex flex-col items-center justify-center p-6 sm:p-10 md:p-14 overflow-hidden pointer-events-auto"
          >
            <div className="w-full max-w-5xl rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-ice-700/30 bg-ink-1/80 backdrop-blur-sm relative z-10">
              {/* Left Side */}
              <div className="md:w-5/12 bg-gradient-to-br from-blue-600/90 to-indigo-700/90 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 opacity-40 mix-blend-overlay pointer-events-none"></div>
                <div className="relative z-10">
                  <Reveal>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Let&apos;s Chat</h2>
                  </Reveal>
                  <Reveal delay={80}>
                    <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed">
                      Have a question, project idea, or internship opportunity?
                    </p>
                  </Reveal>
                </div>

                <Reveal delay={160} className="relative z-10 space-y-4 text-sm text-blue-50">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-none">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                    </span>
                    <a href={`mailto:${EMAIL}`} className="hover:underline break-all">{EMAIL}</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-none">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    </span>
                    <a href="tel:+919489326089" className="hover:underline">+91 94893 26089</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-none">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    </span>
                    <span>Vellore, Tamil Nadu, India</span>
                  </div>
                </Reveal>
              </div>
              
              {/* Right Side */}
              <div className="md:w-7/12 p-8 md:p-12">
                <Reveal delay={240}>
                  <h3 className="text-2xl font-semibold text-ice-50 mb-6">Send a Message</h3>
                </Reveal>
                <form className="space-y-4" onSubmit={async (e) => {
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
                    // Fall back to mailto when no backend is configured
                  }
                  const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
                  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
                  setContactStatus("mailto");
                  form.reset();
                }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Reveal delay={300}>
                      <input 
                        type="text" 
                        name="name"
                        placeholder="Your Name" 
                        required
                        className="w-full bg-ice-500/10 border border-ice-500/20 rounded-xl px-4 py-3 text-ice-50 placeholder-ice-400 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                      />
                    </Reveal>
                    <Reveal delay={340}>
                      <input 
                        type="email" 
                        name="email"
                        placeholder="Your Email" 
                        required
                        className="w-full bg-ice-500/10 border border-ice-500/20 rounded-xl px-4 py-3 text-ice-50 placeholder-ice-400 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                      />
                    </Reveal>
                  </div>
                  <Reveal delay={400}>
                    <input 
                      type="text" 
                      name="subject"
                      placeholder="Subject" 
                      required
                      className="w-full bg-ice-500/10 border border-ice-500/20 rounded-xl px-4 py-3 text-ice-50 placeholder-ice-400 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                    />
                  </Reveal>
                  <Reveal delay={460}>
                    <textarea 
                      name="message"
                      placeholder="Tell me about your project or opportunity..." 
                      required
                      rows={4}
                      className="w-full bg-ice-500/10 border border-ice-500/20 rounded-xl px-4 py-3 text-ice-50 placeholder-ice-400 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors resize-none"
                    ></textarea>
                  </Reveal>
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
                  <Reveal delay={520}>
                    <button 
                      type="submit" 
                      disabled={contactStatus === "sending"}
                      className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-white font-medium py-3 rounded-xl transition-colors shadow-[0_0_15px_rgba(59,130,246,0.4)] mt-2 cursor-pointer"
                    >
                      {contactStatus === "sending" ? "Sending..." : "Send Message"}
                    </button>
                  </Reveal>
                </form>
                
                <Reveal delay={580}>
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-ice-400">Or connect directly:</span>
                    <div className="flex gap-3">
                      <CopyEmail email={EMAIL} className="frost-icon !rounded-full">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                      </CopyEmail>
                      <a href="https://github.com/janarth-24" target="_blank" rel="noopener noreferrer" className="frost-icon !rounded-full" aria-label="GitHub">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                      </a>
                      <a href="https://www.linkedin.com/in/janarthanan-p-/" target="_blank" rel="noopener noreferrer" className="frost-icon !rounded-full" aria-label="LinkedIn">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="relative z-10 border-t border-white/10 bg-ink-0/60 backdrop-blur-sm pointer-events-auto">
            <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-14 py-12">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div>
                  <p className="text-lg font-semibold text-ice-50 tracking-tight">Janarthanan P</p>
                  <p className="text-sm text-ice-400 mt-1">
                    Aspiring Software, Full Stack &amp; Flutter Developer · Vellore, India
                  </p>
                </div>

                <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ice-300">
                  <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-ice-50 transition-colors cursor-pointer">
                    Home
                  </button>
                  <button type="button" onClick={() => document.querySelector('[data-kb-section="about"]')?.scrollIntoView({ behavior: "smooth" })} className="hover:text-ice-50 transition-colors cursor-pointer">
                    About
                  </button>
                  <button type="button" onClick={() => document.querySelector('[data-kb-section="experience"]')?.scrollIntoView({ behavior: "smooth" })} className="hover:text-ice-50 transition-colors cursor-pointer">
                    Experience
                  </button>
                  <button type="button" onClick={() => document.querySelector('[data-kb-section="project1"]')?.scrollIntoView({ behavior: "smooth" })} className="hover:text-ice-50 transition-colors cursor-pointer">
                    Projects
                  </button>
                  <a href="./resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-ice-50 transition-colors">
                    Resume
                  </a>
                </nav>

                <div className="flex items-center gap-3">
                  <CopyEmail email={EMAIL} className="frost-icon !rounded-full">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                  </CopyEmail>
                  <a href="https://github.com/janarth-24" target="_blank" rel="noopener noreferrer" className="frost-icon !rounded-full" aria-label="GitHub">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                  </a>
                  <a href="https://www.linkedin.com/in/janarthanan-p-/" target="_blank" rel="noopener noreferrer" className="frost-icon !rounded-full" aria-label="LinkedIn">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ice-500">
                <p>© {new Date().getFullYear()} Janarthanan P. All rights reserved.</p>
                <p>Built with Next.js, Tailwind CSS &amp; React Three Fiber</p>
              </div>
            </div>
          </footer>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
        <SectionNav />
      </div>
    </SmoothScroll>
    </>
  );
}
