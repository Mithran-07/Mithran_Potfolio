import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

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
  title: "Mithran A. — Applied AI & GenAI Engineer",
  description: "Personal engineering portfolio of Mithran A., undergraduate in Artificial Intelligence & Machine Learning at Chennai Institute of Technology. Specializing in computer vision, agentic pipelines, deep learning research, and deterministic software architectures.",
  keywords: [
    "Mithran A",
    "AI Engineer",
    "Machine Learning Engineer",
    "Computer Vision",
    "DermAI",
    "AegisSwarm",
    "Pathway Streaming RAG",
    "RegShield",
    "Chennai Institute of Technology",
    "PyTorch",
    "LangGraph"
  ],
  authors: [{ name: "Mithran A.", url: "https://github.com/Mithran-07" }],
  creator: "Mithran A.",
  openGraph: {
    title: "Mithran A. — Applied AI & GenAI Engineer",
    description: "Personal engineering portfolio and research case studies across computer vision, agentic pipelines, and high-throughput systems.",
    type: "website",
    locale: "en_US",
    siteName: "Mithran A. Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mithran A. — Applied AI & GenAI Engineer",
    description: "Personal engineering portfolio and research case studies across computer vision, agentic pipelines, and high-throughput systems.",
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
