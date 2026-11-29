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
  metadataBase: new URL("https://mithran-sandy.vercel.app"),
  title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
  description: `Personal engineering portfolio of ${PERSONAL_INFO.name}, undergraduate Artificial Intelligence and Machine Learning student at ${PERSONAL_INFO.institution}. Focused on agentic AI, generative AI applications, AI security, and multimodal software systems.`,
  keywords: [
    PERSONAL_INFO.name,
    "Applied AI Engineer",
    "Agentic AI",
    "Generative AI",
    "AI Security",
    "Multimodal AI",
    "VerityOps AI",
    "Clipsona",
    "AutoHeal AI",
    "DermAI V2",
    "Sentinel Vault",
    "RegShield",
    "Chennai Institute of Technology",
    "PyTorch",
    "LangGraph",
    "FastAPI",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
    description: `Personal engineering portfolio and technical case studies of ${PERSONAL_INFO.name} across agentic AI, AI security, multimodal systems, and applied machine learning.`,
    url: "https://mithran-sandy.vercel.app",
    type: "website",
    locale: "en_US",
    siteName: `${PERSONAL_INFO.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
    description: `Personal engineering portfolio and technical case studies of ${PERSONAL_INFO.name} across agentic AI, AI security, multimodal systems, and applied machine learning.`,
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 md:py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
