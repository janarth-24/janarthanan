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
  const [contactStatus, setContactStatus] = useState<null | "sending" | "sent" | "mailto">(null);

  return (
    <>
      <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. On mobile
            the canvas lives inside the hero instead (see below) so it scrolls
            away and the rest of the page is clean, fast 2D. */}
        {!isMobile && (
          <div className="fixed inset-0 z-0">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              Janarthanan P
            </span>
            {/* Wrapper (not the pill itself) carries the hide: .status-pill
                hard-sets display:inline-flex, which beats Tailwind's .hidden
                due to CSS source order, so hiding must happen on a parent. */}
            <span className="hidden md:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <NavBar />
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            {/* Mobile-only 3D centerpiece. Lives inside the hero (scrolls away
                with it) and takes pointer events so keycaps are tappable. */}
            {isMobile && (
              <div className="w-full h-[34vh] mt-12 -mb-4 pointer-events-auto">
                <FrozenKeyboard mobile />
              </div>
            )}
            <div className="mt-2 md:mt-20">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-[12vw] md:text-[8vw] lg:text-[6.5vw] font-bold tracking-tight text-ice-50 leading-[0.95] mt-4 mb-2">
                <HeroWord text="Janarthanan P" delay={120} />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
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
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                {/* Mobile-only full-width break: forces the social icons onto
                    their own row below the two primary buttons. Hidden on md+
                    so desktop keeps everything on a single line. */}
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

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-10 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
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

          {/* About */}
          <section
            data-kb-section="about"
            className="relative py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="w-full max-w-5xl relative mx-auto flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
              <div className="flex-1 w-full max-w-2xl text-left">
                <Reveal className="text-center md:text-left">
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {t("about.subtitle")}
                  </p>
                </Reveal>
                <Reveal delay={80} className="text-center md:text-left">
                  <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-6">
                    {t("about.title")}
                  </h2>
                </Reveal>
                <Reveal delay={160} className="space-y-4 text-left bg-white/[0.02] border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                  <p className="text-ice-200 text-base sm:text-lg leading-relaxed">
                    {t("about.body1")}
                  </p>
                  <p className="text-ice-200 text-base sm:text-lg leading-relaxed">
                    {t("about.body2")}
                  </p>
                  <p className="text-ice-200 text-base sm:text-lg leading-relaxed">
                    {t("about.body3")}
                  </p>
                  <p className="text-ice-200 text-base sm:text-lg leading-relaxed">
                    {t("about.body4")}
                  </p>
                </Reveal>
              </div>
              
              <Reveal delay={240} className="flex-none md:mt-16">
                <div className="relative w-56 sm:w-64 md:w-72 lg:w-80 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-ice-700/30 shadow-[0_0_40px_rgba(234,242,251,0.1)] pointer-events-auto group">
                  <div className="absolute inset-0 bg-ice-500/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="./profile.png"
                    alt="Janarthanan P"
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            </div>
          </section>

          {/* Services */}
          <section
            data-kb-section="services"
            className="relative p-6 sm:p-10 md:p-14 py-24"
          >
            <div className="text-center mb-16">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("services.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("services.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((svc, idx) => (
                <Reveal
                  key={`svc-${idx}`}
                  delay={idx * 120}
                  className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-2xl hover:bg-white/10 transition-colors duration-500 pointer-events-auto flex flex-col items-center text-center group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-ice-500/20 text-ice-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:text-ice-50 group-hover:bg-ice-500/30 transition-all duration-300">
                    {svc.icon}
                  </div>
                  <h3 className="text-xl font-bold text-ice-50 mb-3">
                    {pick(svc.title, lang)}
                  </h3>
                  <p className="text-ice-200 text-sm leading-relaxed">
                    {pick(svc.desc, lang)}
                  </p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Stack — desktop relies on the 200vh scroll + sticky title while
              the keyboard does the talking on hover. On mobile (md:) that
              choreography is gone, so we drop the tall scroll and render a
              real, legible skills grid with the same taglines. */}
          <section
            data-kb-section="stack"
            className="relative md:min-h-[200vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[150vh]">
              <div className="md:sticky md:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    <span className="hidden md:inline">{t("stack.hint")}</span>
                    <span className="md:hidden">{t("stack.hintMobile")}</span>
                  </p>
                </Reveal>
              </div>

              {/* Mobile skills grid (recovers the hover interaction as static
                  content the keyboard can't surface on touch). */}
              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/70 backdrop-blur-sm border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Experience — title is sticky at top-24 (feels anchored) but sits
              BEHIND the cards (z-0 vs. card wrapper's z-10), so as you scroll
              the card slides over the title. The section has no extra filler
              beyond the cards, so when you scroll past the last card the
              section ends and the title un-pins and exits the viewport at the
              same time — giving the "anchored then both disappear" feel. */}
          <section
            data-kb-section="experience"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("experience.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("experience.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-2xl shadow-black/40 hover:bg-white/10 transition-colors duration-500"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-ice-100 leading-relaxed"
                      >
                        <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  
                  {exp.certificates && exp.certificates.length > 0 && (
                    <div className="mt-6 pointer-events-auto flex flex-wrap gap-3">
                      {exp.certificates.map((cert, i) => (
                        <a
                          key={i}
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="frost-btn frost-btn--primary !py-2 !px-4 text-xs font-medium inline-flex items-center gap-2"
                        >
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                          </svg>
                          {pick(cert.label, lang)}
                        </a>
                      ))}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section
            data-kb-section="certifications"
            className="relative p-6 sm:p-10 md:p-14 py-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("certifications.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("certifications.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <Reveal
                  key={`cert-${idx}`}
                  delay={idx * 120}
                  className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 shadow-2xl hover:bg-white/10 transition-colors duration-500 pointer-events-auto flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-bold text-ice-50 mb-2 leading-tight">
                      {pick(cert.title, lang)}
                    </h3>
                    <p className="text-ice-400 text-sm">{cert.issuer}</p>
                  </div>
                  <div className="mt-6">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className="frost-btn frost-btn--primary !py-2 !px-4 text-xs font-medium inline-flex items-center gap-2"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </svg>
                      {t("certifications.view")}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Projects */}
          {projects.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative py-20 md:min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative bg-white/[0.03] border border-white/5 rounded-[2rem] p-8 sm:p-12 backdrop-blur-sm shadow-2xl"
                    : "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24 bg-white/[0.03] border border-white/5 rounded-[2rem] p-8 sm:p-12 backdrop-blur-sm shadow-2xl"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 md:justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex md:justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Education */}
          <section
            data-kb-section="education"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("education.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("education.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {education.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-2xl shadow-black/40 hover:bg-white/10 transition-colors duration-500"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  {exp.bullets.length > 0 && (
                    <ul className="space-y-2.5 mb-6">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-ice-100 leading-relaxed"
                        >
                          <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                          <span>{pick(b, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          data-cursor="hover"
                          className="frost-chip"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </section>

          {/* Awards */}
          <section
            data-kb-section="awards"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("awards.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("awards.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {awards.map((exp, idx) => (
                <Reveal
                  key={`award-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-2xl shadow-black/40 hover:bg-white/10 transition-colors duration-500"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  {exp.bullets.length > 0 && (
                    <ul className="space-y-2.5 mb-6">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-ice-100 leading-relaxed"
                        >
                          <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                          <span>{pick(b, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          data-cursor="hover"
                          className="frost-chip"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </section>

          {/* 
          Testimonials
          <section
            data-kb-section="testimonials"
            className="relative p-6 sm:p-10 md:p-14 py-24"
          >
            <div className="text-center mb-16">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("testimonials.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("testimonials.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((test, idx) => (
                <Reveal
                  key={`test-${idx}`}
                  delay={idx * 120}
                  className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-2xl hover:bg-white/10 transition-colors duration-500 pointer-events-auto"
                >
                  <svg className="w-8 h-8 text-ice-500/50 mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-ice-200 leading-relaxed italic mb-6">"{pick(test.quote, lang)}"</p>
                  <div>
                    <p className="text-ice-50 font-bold">{test.name}</p>
                    <p className="text-ice-400 text-sm">{pick(test.title, lang)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          Extracurriculars
          <section
            data-kb-section="extracurriculars"
            className="relative p-6 sm:p-10 md:p-14 py-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("extracurriculars.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("extracurriculars.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {extracurriculars.map((extra, idx) => (
                <Reveal
                  key={`extra-${idx}`}
                  delay={idx * 120}
                  className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-2xl hover:bg-white/10 transition-colors duration-500"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(extra.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {extra.organization}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(extra.period, lang)}
                    </span>
                  </header>
                  <p className="text-ice-200 leading-relaxed">
                    {pick(extra.desc, lang)}
                  </p>
                </Reveal>
              ))}
            </div>
          </section>
          */}

          {/* Publications */}
          <section
            data-kb-section="publications"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("publications.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("publications.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {publications.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-2xl shadow-black/40 hover:bg-white/10 transition-colors duration-500"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  {exp.bullets.length > 0 && (
                    <ul className="space-y-2.5 mb-6">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-ice-100 leading-relaxed"
                        >
                          <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                          <span>{pick(b, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          data-cursor="hover"
                          className="frost-chip"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </Reveal>
              ))}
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
