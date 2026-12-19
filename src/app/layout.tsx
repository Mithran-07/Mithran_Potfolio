import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PERSONAL_INFO } from "@/data/portfolio";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PERSONAL_INFO.siteUrl),
  title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
  description: `Personal AI/ML engineering portfolio of ${PERSONAL_INFO.name}, ${PERSONAL_INFO.degree} undergraduate at ${PERSONAL_INFO.institution} and AWS Certified AI Practitioner (AIF-C01).`,
  alternates: {
    canonical: "/",
  },
  keywords: [
    PERSONAL_INFO.name,
    "AI/ML Engineer",
    "Generative AI Engineer",
    "Agentic AI Engineer",
    "AWS Certified AI Practitioner",
    "AIF-C01",
    "VerityOps AI",
    "Clipsona",
    "AutoHeal AI",
    "MergeFlow AI",
    "DermAI V2",
    "Skin Lesion Classification",
    "ClearFlow TN",
    "Sentinel Vault",
    "Chennai Institute of Technology",
    "PyTorch",
    "LangGraph",
    "FastAPI",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
    description: `Portfolio and technical case studies of ${PERSONAL_INFO.name} across agentic AI systems, generative AI workflows, AI security, multimodal applications, and applied machine learning.`,
    url: PERSONAL_INFO.siteUrl,
    type: "website",
    locale: "en_US",
    siteName: `${PERSONAL_INFO.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
    description: `Portfolio and technical case studies of ${PERSONAL_INFO.name} across agentic AI, generative AI, AI security, and applied machine learning.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  url: PERSONAL_INFO.siteUrl,
  jobTitle: PERSONAL_INFO.role,
  email: `mailto:${PERSONAL_INFO.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PERSONAL_INFO.institution,
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "AWS Certified AI Practitioner (AIF-C01)",
    recognizedBy: {
      "@type": "Organization",
      name: "Amazon Web Services",
    },
  },
  sameAs: [
    PERSONAL_INFO.github,
    PERSONAL_INFO.linkedin,
    PERSONAL_INFO.medium,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141413] font-sans antialiased selection:bg-[#D9381E]/15 selection:text-[#D9381E]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#141413] focus:text-[#FAF8F5] focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <Navbar />
        <main
          id="main-content"
          className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 md:py-12"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
