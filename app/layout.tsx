import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticTargets from "@/components/MagneticTargets";
import SeasonProvider, {
  SEASON_BOOT_SCRIPT,
} from "@/components/SeasonProvider";
import LanguageProvider, {
  LANG_BOOT_SCRIPT,
} from "@/components/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://janarthanan-seven.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Janarthanan P | Software Developer, Full Stack & Python Developer",
  description:
    "Portfolio of Janarthanan P — Software Developer, Full Stack Developer, Python & Flutter Engineer in Vellore, India. Explore VaravuSelavu, Aquanova, AI/ML projects, and ICCIS 3.0 research.",
  keywords: [
    "Janarthanan P",
    "Janarthanan",
    "Janarthanan Portfolio",
    "Software Developer",
    "Full Stack Developer",
    "Python Developer",
    "Flutter Developer",
    "Next.js Portfolio",
    "FastAPI Developer",
    "Vellore Software Engineer",
    "VaravuSelavu",
    "Aquanova",
  ],
  authors: [{ name: "Janarthanan P", url: SITE_URL }],
  creator: "Janarthanan P",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Janarthanan P | Software Developer & Full Stack Engineer",
    description:
      "Explore Janarthanan P's projects (VaravuSelavu, Aquanova, Academic Management, AI/ML), internships, and published ICCIS 3.0 research.",
    url: SITE_URL,
    siteName: "Janarthanan P Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 800,
        alt: "Janarthanan P — Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Janarthanan P | Software Developer & Full Stack Engineer",
    description:
      "Software Developer | Full Stack Developer | Python & Flutter Engineer. View projects, resume, and AI/ML research.",
    images: ["/profile.png"],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Janarthanan P",
      url: SITE_URL,
      image: `${SITE_URL}/profile.png`,
      jobTitle: "Software Developer",
      description:
        "Final-year Computer Science & Engineering student specializing in Full Stack Development, Python, Flutter, and AI/ML.",
      email: "mailto:janarthanangp24@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vellore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Annai Mira College of Engineering and Technology",
      },
      sameAs: [
        "https://github.com/janarth-24",
        "https://www.linkedin.com/in/janarthanan-p-/",
      ],
      knowsAbout: [
        "Python",
        "Full Stack Development",
        "React",
        "Next.js",
        "TypeScript",
        "FastAPI",
        "Flask",
        "Flutter",
        "Dart",
        "Machine Learning",
        "Artificial Intelligence",
        "PostgreSQL",
        "Firebase",
      ],
    },
    {
      "@type": "WebSite",
      name: "Janarthanan P Portfolio",
      url: SITE_URL,
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#060e1c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Run synchronously before hydration to apply the user's stored
            season + language — avoids a flash of the default values. */}
        <script dangerouslySetInnerHTML={{ __html: SEASON_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <SeasonProvider>
            <ScrollProgress />
            {children}
            <CustomCursor />
            <MagneticTargets />
          </SeasonProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
