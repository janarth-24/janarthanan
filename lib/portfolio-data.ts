export type Localised = { es: string; en: string };

export type PortfolioProject = {
  num: string;
  name: Localised;
  tagline: Localised;
  category: "Full Stack" | "Mobile" | "AI / ML" | "Web";
  accent: string;
  stack: string[];
  features: string[];
  desc: Localised;
  details: Localised;
  url?: string;
  github?: string;
  apk?: string;
  media?: string[];
  featured?: boolean;
};

export const EMAIL = "janarthanangp24@gmail.com";
export const PHONE = "+91 94893 26089";
export const GITHUB_URL = "https://github.com/janarth-24";
export const LINKEDIN_URL = "https://www.linkedin.com/in/janarthanan-p-/";

export const PROJECTS: PortfolioProject[] = [
  {
    num: "01",
    name: { es: "VaravuSelavu", en: "VaravuSelavu" },
    tagline: {
      es: "Finanzas personales, flujo de caja e inversiones",
      en: "Personal Finance, Cashflow & Investment Tracker",
    },
    category: "Full Stack",
    accent: "from-cyan-500/20 via-blue-500/10 to-violet-600/20",
    stack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "React Native", "Expo"],
    features: [
      "Income, expense & multi-account transfers with carry-forward balances",
      "Investment portfolio, budgets, bill reminders & savings goals",
      "CSV & PDF statement export across Web and Expo Mobile",
    ],
    desc: {
      es: "Rastreador personal de finanzas, flujo de caja e inversiones para Web y Móvil.",
      en: "Full-stack personal finance tracker to manage cashflow, budgets, bill reminders, and investments across Web and Mobile.",
    },
    details: {
      es: "Aplicación full-stack de finanzas personales para registrar ingresos, gastos, transferencias entre cuentas, presupuestos, recordatorios de facturas, metas de ahorro e inversiones. Construida con React + TypeScript en Web, Expo React Native en Móvil y un backend asíncrono con FastAPI y PostgreSQL.",
      en: "Full-stack personal finance tracker to log income, expenses, account transfers, budgets, bill reminders, savings goals, and investments with CSV/PDF export. Built with React + TypeScript on Web, Expo React Native on Mobile, and an async FastAPI + PostgreSQL backend.",
    },
    url: "https://varavu-selavu-sigma.vercel.app",
    github: "https://github.com/janarth-24/VaravuSelavu",
    apk: "https://github.com/janarth-24/VaravuSelavu/tree/main/mobile",
    media: [
      "https://raw.githubusercontent.com/janarth-24/VaravuSelavu/main/docs/screenshots/web-dashboard.png",
      "https://raw.githubusercontent.com/janarth-24/VaravuSelavu/main/docs/screenshots/mobile-app.jpg",
    ],
    featured: true,
  },
  {
    num: "02",
    name: {
      es: "Aquanova (Califnco E-Commerce)",
      en: "Aquanova (Califnco E-Commerce)",
    },
    tagline: {
      es: "Plataforma E-Commerce full-stack para purificadores de agua",
      en: "Full-Stack Water Purifier E-Commerce & Admin Platform",
    },
    category: "Full Stack",
    accent: "from-sky-500/20 via-cyan-500/10 to-indigo-500/20",
    stack: ["TypeScript", "React", "React Native", "Expo", "Firebase", "Razorpay", "n8n"],
    features: [
      "Customer & Dealer mobile app (Expo Router) + responsive React Admin Panel",
      "Firebase Auth, Firestore, Cloud Functions, Razorpay & OpenStreetMap",
      "n8n AI Instagram workflow automation & Cloudinary media pipeline",
    ],
    desc: {
      es: "Plataforma completa de comercio electrónico con app móvil, panel administrativo, pagos con Razorpay y automatización con n8n.",
      en: "Full-stack water purifier e-commerce platform with Expo mobile app, React admin panel, Firebase backend, Razorpay, and n8n automation.",
    },
    details: {
      es: "Sistema completo de e-commerce construido con React Native (Expo Router), React + TypeScript, Firebase (Auth, Firestore, Cloud Functions, FCM), Razorpay, OpenStreetMap, Cloudinary y automatización con n8n.",
      en: "Complete full-stack e-commerce system built with React Native (Expo Router), React + TypeScript, Firebase (Auth, Firestore, Cloud Functions, FCM), Razorpay, OpenStreetMap, Cloudinary, and n8n AI automation.",
    },
    url: "https://aquanova-blond.vercel.app",
    github: "https://github.com/janarth-24/aquanova",
    media: [
      "https://raw.githubusercontent.com/janarth-24/aquanova/main/docs/screenshots/admin-dashboard.png",
      "https://raw.githubusercontent.com/janarth-24/aquanova/main/docs/screenshots/mobile-home.png",
      "https://raw.githubusercontent.com/janarth-24/aquanova/main/docs/screenshots/mobile-catalog.png",
    ],
  },
  {
    num: "03",
    name: {
      es: "Academic Management (Attendance)",
      en: "Academic Management (Attendance)",
    },
    tagline: {
      es: "Asistencia con geocerca GPS en Flutter y Firebase",
      en: "Flutter GPS-Geofenced Attendance & Academic Platform",
    },
    category: "Mobile",
    accent: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    stack: ["Flutter", "Dart", "Firebase", "Cloud Functions", "GPS Geofencing"],
    features: [
      "Live GPS geofencing to verify classroom presence before check-in",
      "Dedicated modules for Students, Teachers, and Administrators",
      "Cross-platform Flutter mobile app backed by Firebase & Cloud Functions",
    ],
    desc: {
      es: "Aplicación Flutter para digitalizar la gestión académica y asistencia mediante geocerca GPS en tiempo real.",
      en: "Flutter-based academic management app featuring GPS-based geofencing attendance for students, teachers, and administrators.",
    },
    details: {
      es: "Academic Management (AM) es una aplicación Flutter conectada a Firebase que simplifica la gestión académica e incluye registro de asistencia verificado por geocerca GPS.",
      en: "Academic Management (AM) is a Flutter + Firebase application that streamlines academic workflows with live GPS geofencing attendance verification.",
    },
    github: "https://github.com/janarth-24/attendance",
    media: [
      "https://raw.githubusercontent.com/janarth-24/attendance/main/assets/images/Blue%20Banner.png",
      "https://raw.githubusercontent.com/janarth-24/attendance/main/assets/images/Splash1.png",
    ],
  },
  {
    num: "04",
    name: {
      es: "Predicción de Enfermedad Renal con ML",
      en: "Kidney Disease Prediction using ML",
    },
    tagline: {
      es: "Clasificación clínica y evaluación de riesgo",
      en: "Clinical Attribute Classification & Risk Scoring",
    },
    category: "AI / ML",
    accent: "from-violet-500/20 via-indigo-500/10 to-cyan-500/20",
    stack: ["Python", "Scikit-learn", "SVM", "Random Forest", "XGBoost", "Pandas"],
    features: [
      "Data preprocessing, feature scaling & exploratory analysis",
      "Benchmarked SVM, Random Forest, and XGBoost classifiers",
      "Prediction workflow identifying kidney disease risk levels",
    ],
    desc: {
      es: "Sistema de machine learning para clasificar pacientes según atributos clínicos y médicos.",
      en: "Machine learning system to classify patients based on clinical attributes and identify kidney disease risk levels.",
    },
    details: {
      es: "Desarrollé un sistema de predicción de enfermedad renal basado en machine learning con Python y Scikit-learn, comparando SVM, Random Forest y XGBoost para identificar niveles de riesgo clínico.",
      en: "Developed a machine learning-based kidney disease prediction system using Python and Scikit-learn. Performed data preprocessing, feature scaling, EDA, and compared SVM, Random Forest, and XGBoost models to predict risk levels.",
    },
    github: "https://github.com/janarth-24/kidney-disease-prediction",
    media: [
      "https://raw.githubusercontent.com/janarth-24/kidney-disease-prediction/main/reports/figures/shap_summary.png",
    ],
  },
  {
    num: "05",
    name: {
      es: "Detección de Enfermedades en Tomate",
      en: "Tomato Plant Disease Detection",
    },
    tagline: {
      es: "Visión por computadora y pérdida de rendimiento",
      en: "Deep Learning Leaf Diagnosis & Yield Loss Estimation",
    },
    category: "AI / ML",
    accent: "from-blue-500/20 via-cyan-500/10 to-emerald-500/20",
    stack: ["Python", "TensorFlow", "OpenCV", "Flask", "HTML", "CSS", "JavaScript"],
    features: [
      "CNN model trained on tomato leaf imagery for multi-class detection",
      "Yield loss prediction module estimating crop impact by severity",
      "Real-time inference served via a Flask backend API",
    ],
    desc: {
      es: "Modelo de deep learning para identificar enfermedades en hojas de tomate y estimar pérdida de rendimiento.",
      en: "Deep learning model to identify multiple tomato leaf diseases and estimate crop yield loss via a real-time Flask backend.",
    },
    details: {
      es: "Entrené un modelo de deep learning con imágenes de hojas de tomate para identificar múltiples enfermedades con alta precisión e integré un backend en Flask para predicciones en tiempo real.",
      en: "Trained a deep learning model on tomato leaf images to identify multiple plant diseases with high accuracy, paired with a yield loss estimation module and Flask backend for real-time predictions.",
    },
    github: "https://github.com/janarth-24/ai-projects-",
  },
  {
    num: "06",
    name: { es: "Master SK Academy", en: "Master SK Academy Website" },
    tagline: {
      es: "Sitio web educativo responsivo",
      en: "Responsive Educational Institute Platform",
    },
    category: "Web",
    accent: "from-sky-500/20 via-blue-500/10 to-indigo-500/20",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    features: [
      "Course catalog, academic highlights & contact workflows",
      "Mobile-first responsive layout optimized for all screen sizes",
      "Deployed live on Vercel for Master SK Academy, Vellore",
    ],
    desc: {
      es: "Sitio web educativo responsive para Master SK Academy en Vellore.",
      en: "Responsive educational website for Master SK Academy, Vellore showcasing course listings and academic details.",
    },
    details: {
      es: "Desarrollé un sitio web educativo responsive para Master SK Academy, Vellore, usando HTML, CSS, JavaScript y Bootstrap.",
      en: "Developed a responsive educational website for Master SK Academy, Vellore, using HTML, CSS, JavaScript, and Bootstrap with clean navigation and course listings.",
    },
    url: "https://master-sk-academy.vercel.app",
    github: "https://github.com/janarth-24/Master_SK_Academy",
    media: [
      "https://raw.githubusercontent.com/janarth-24/Master_SK_Academy/main/image/backgroun.jpg",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming",
    accent: "from-cyan-400 to-blue-500",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C", "C++", "Dart"],
  },
  {
    title: "Frontend & Mobile",
    accent: "from-blue-400 to-indigo-500",
    items: ["HTML5", "CSS3", "React", "Next.js", "Flutter", "React Native", "Bootstrap"],
  },
  {
    title: "Backend & APIs",
    accent: "from-violet-400 to-purple-500",
    items: ["Python", "FastAPI", "Flask", "REST APIs", "Supabase", "Firebase"],
  },
  {
    title: "Database",
    accent: "from-emerald-400 to-cyan-500",
    items: ["PostgreSQL", "MySQL", "SQLite", "Cloud Firestore"],
  },
  {
    title: "Tools",
    accent: "from-sky-400 to-violet-500",
    items: ["Git", "GitHub", "VS Code", "Docker"],
  },
  {
    title: "Additional Interests",
    accent: "from-fuchsia-400 to-cyan-400",
    items: ["Artificial Intelligence", "Machine Learning", "Workflow Automation"],
  },
] as const;

export const EXPLORING_ITEMS = [
  { title: "Artificial Intelligence", tag: "AI Systems", desc: "Applied AI workflows, intelligent assistants, and healthcare research." },
  { title: "Machine Learning", tag: "Predictive Models", desc: "Scikit-learn, TensorFlow, and computer vision pipelines." },
  { title: "Python Development", tag: "Backend & Data", desc: "Async FastAPI services, Flask APIs, and clean Python tooling." },
  { title: "Full Stack Development", tag: "End-to-End Apps", desc: "TypeScript, React, Next.js, and relational database architecture." },
  { title: "Workflow Automation", tag: "Productivity", desc: "Automating repetitive processes, exports, and scheduled tasks." },
  { title: "Modern Web Technologies", tag: "3D & Performance", desc: "Interactive WebGL interfaces, accessibility, and fast static builds." },
] as const;

export const EXPERIENCES = [
  {
    role: "Flutter Developer Intern",
    company: "Starvik Solution Pvt Ltd",
    period: "June 2026 – July 2026",
    location: "Vellore, India",
    bullets: [
      "Developed cross-platform mobile applications using Flutter and Dart for Android and iOS.",
      "Designed responsive user interfaces following Material Design principles.",
      "Integrated REST APIs and Firebase services, including Authentication and Cloud Firestore.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    certificates: [
      {
        label: "Work Experience Certificate",
        url: "https://drive.google.com/file/d/1vKZOhTlWNUED2uZn-hiZbyHcxECY89ac/view?usp=sharing",
      },
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "NeuraGlobal",
    period: "February 2026 – March 2026",
    location: "Vellore, India",
    bullets: [
      "Contributed to Lingua AI, an AI-powered language learning platform, across frontend and backend features.",
      "Developed and integrated backend modules, REST APIs, and database operations.",
      "Collaborated with cross-functional teams to connect frontend components with backend services.",
    ],
    stack: ["React", "Flask", "Python", "REST APIs", "SQL"],
    certificates: [
      {
        label: "Work Experience Certificate",
        url: "https://drive.google.com/file/d/12RAcERrRLzKnFxccdTjIxlwUYuCJn8og/view?usp=sharing",
      },
      {
        label: "Internship Certificate",
        url: "https://drive.google.com/file/d/1Ck1yDUHHw-_tdB0_rtUbTGv1TID-avZX/view?usp=sharing",
      },
    ],
  },
  {
    role: "AI & IBM Cloud Technologies Intern",
    company: "Edunet Foundation (IBM SkillsBuild)",
    period: "June 2025 – July 2025",
    location: "Remote",
    bullets: [
      "Completed a 4-week internship focused on Artificial Intelligence and IBM Cloud Technologies.",
      "Applied machine learning concepts and cloud computing fundamentals to build AI-based solutions.",
      "Gained hands-on experience with AI workflows, data analysis, and cloud application development.",
    ],
    stack: ["Artificial Intelligence", "Machine Learning", "IBM Cloud"],
    certificates: [
      {
        label: "IBM Cloud & AI Certificate",
        url: "https://drive.google.com/file/d/1k1cUnhRpOLbEhJC49ClVrAxweFuF4vdX/view?usp=sharing",
      },
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Engineering (B.E.) – Computer Science and Engineering",
    institution: "Annai Mira College of Engineering and Technology (Anna University)",
    period: "2023 – 2027",
    score: "CGPA: 8.445 / 10",
  },
  {
    degree: "Higher Secondary (Class XII)",
    institution: "Dr. Natarajan Matric Hr. Sec. School (State Board)",
    period: "2023",
    score: "Score: 80.5%",
  },
];

export const PUBLICATION = {
  title: "A Comprehensive Study of Artificial Intelligence Applications in Kidney Disease and Future Directions for Research",
  venue: "Proceedings of the Third International Conference on Cyber & Information Security (ICCIS 3.0)",
  organizer: "PG Department of Data Science, Dwaraka Doss Goverdhan Doss Vaishnav College (Autonomous), Chennai, India",
  date: "September 2025",
  isbn: "978-93-94412-34-7",
};

export const ACHIEVEMENTS = [
  {
    title: "Treasurer, IDC-AMECT Student Club",
    detail: "Managed financial planning and budgeting while supporting technical events and student activities.",
  },
  {
    title: "Smart India Hackathon (SIH)",
    detail: "Participated in the inter-college hackathon developing technology solutions for real-world problems.",
  },
  {
    title: "MSME Idea Hackathon 4.0 & 5.0",
    detail: "Presented startup and technology-driven ideas in the national innovation challenge.",
  },
  {
    title: "IDC Nexus Hackathon",
    detail: "Collaborated in a team to design and build software solutions in a competitive environment.",
  },
];
