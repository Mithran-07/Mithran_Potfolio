import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Mail, FileText, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL_INFO, PROJECTS, CREDENTIALS } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Marquee } from "@/components/Marquee";
import { TechnologyTag } from "@/components/TechnologyTag";


export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const keyCredentials = CREDENTIALS.filter((c) => c.type === "Internship" || c.type === "Hackathon");

  return (
    <div className="space-y-24 md:space-y-32">
      {/* ─────────────────────────────────────────────────────────
          Hero Section — Editorial Typography & Positioning
          ───────────────────────────────────────────────────────── */}
      <section className="pt-6 sm:pt-12 md:pt-16 border-b border-[#E7E2D8] pb-16 md:pb-24">
        {/* Top Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-[#8C827A] mb-8 pb-4 border-b border-[#F0EBE0]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D9381E] inline-block animate-pulse" />
            <span className="text-[#141413] font-semibold">Available for AI/ML Engineering & Internships</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span>CIT Chennai • B.E. AI & ML</span>
            <span>•</span>
            <span>Batch 2024–2028</span>
          </div>
        </div>

        {/* Large Editorial Headline */}
        <div className="space-y-6 max-w-5xl">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-normal text-[#141413] tracking-tight leading-[0.95]">
            Mithran A.
          </h1>
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#57534E] leading-snug">
            Applied AI and GenAI Engineer developing deterministic, explainable systems.
          </p>
        </div>

        {/* Grounded Bio & Academic Scope */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8 space-y-4 text-base sm:text-lg text-[#57534E] leading-relaxed">
            <p>
              Undergraduate engineer at Chennai Institute of Technology entering seventh semester. Specializing in computer vision research, multi-agent LangGraph pipelines, streaming RAG architectures, and zero-knowledge security systems.
            </p>
            <p className="text-sm sm:text-base text-[#8C827A]">
              Double Grade-O (Outstanding) recipient in Google for Developers supported AICTE Virtual Internships across AI/ML and Cybersecurity. Author of computational dermatology benchmarks on HAM10000 achieving 0.9592 test AUC.
            </p>
          </div>

          {/* Social Proof & Networks */}
          <div className="md:col-span-4 flex flex-col space-y-4 pt-2 font-mono text-xs">
            <div className="p-4 bg-[#FFFFFF] border border-[#E7E2D8]">
              <span className="text-[#8C827A] uppercase tracking-wider block mb-1">
                Verified Metrics
              </span>
              <p className="font-serif text-2xl text-[#141413] font-medium">0.9592 AUC</p>
              <p className="text-[#57534E] text-[11px] mt-0.5">HAM10000 DermAI Benchmark</p>
            </div>
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#141413] hover:text-[#D9381E] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#141413] hover:text-[#D9381E] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
              <a
                href={PERSONAL_INFO.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#141413] hover:text-[#D9381E] transition-colors"
              >
                <span>Medium</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>

          </div>
        </div>

        {/* Action CTAs */}
        <div className="mt-12 flex flex-wrap items-center gap-4 pt-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#D9381E] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <span>Explore Selected Work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={PERSONAL_INFO.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#141413] bg-transparent text-[#141413] text-xs font-mono uppercase tracking-wider hover:bg-[#F3EFE6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <FileText className="w-4 h-4" />
            <span>View Resume (PDF)</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Subtle Horizontal Marquee
          ───────────────────────────────────────────────────────── */}
      <section className="-mx-6 sm:-mx-8 lg:-mx-12">
        <Marquee />
      </section>

      {/* ─────────────────────────────────────────────────────────
          Selected Engineering Work
          ───────────────────────────────────────────────────────── */}
      <section>
        <SectionHeading
          index="01"
          category="Selected Implementations"
          title="Engineered Systems & Research"
          subtitle="Rigorous, benchmarked implementations spanning computational dermatology, autonomous vulnerability hunting, and streaming RAG."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featured={true} />
          ))}
        </div>

        <div className="mt-12 text-center border-t border-[#E7E2D8] pt-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#D9381E] transition-colors font-semibold"
          >
            <span>View All {PROJECTS.length} Documented Projects in Archive</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Technical Focus Areas
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <SectionHeading
          index="02"
          category="Engineering Focus"
          title="Technical Capabilities"
          subtitle="Core engineering domains anchored in verified repository code, laboratory evaluations, and production prototypes."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4">
            <span className="font-mono text-xs font-bold text-[#D9381E]">01 / COMPUTER VISION & DL</span>
            <h3 className="font-serif text-2xl font-normal text-[#141413]">
              Computational Dermatology & Vision
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Dual-branch CNNs with attention fusion, patient-level stratification, Grad-CAM saliency heatmaps, and calibrated Out-of-Distribution rejection on dermoscopy datasets.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <TechnologyTag name="PyTorch" />
              <TechnologyTag name="EfficientNet-B4" />
              <TechnologyTag name="Grad-CAM" />
              <TechnologyTag name="HAM10000" />
            </div>
          </div>

          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4">
            <span className="font-mono text-xs font-bold text-[#D9381E]">02 / AGENTIC PIPELINES</span>
            <h3 className="font-serif text-2xl font-normal text-[#141413]">
              Autonomous Security & RAG
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              LangGraph cyclic state orchestration, multi-agent adversarial debate, isolated Docker exploit execution, and streaming RAG ingestion with Pathway for 100k+ word documents.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <TechnologyTag name="LangGraph" />
              <TechnologyTag name="Pathway RAG" />
              <TechnologyTag name="Docker Sandboxes" />
              <TechnologyTag name="NLI Contradiction" />
            </div>
          </div>

          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4">
            <span className="font-mono text-xs font-bold text-[#D9381E]">03 / DETERMINISTIC SYSTEMS</span>
            <h3 className="font-serif text-2xl font-normal text-[#141413]">
              RegTech, Security & IoT
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Deterministic sub-50ms rule engines for AML compliance, Zero-Knowledge client-side AES-256-GCM encryption with Argon2id, and low-power ESP32 biomedical telemetry.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <TechnologyTag name="FastAPI" />
              <TechnologyTag name="Web Crypto API" />
              <TechnologyTag name="ESP32 C++" />
              <TechnologyTag name="Deterministic AML" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Verified Credentials & Internships Preview
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <SectionHeading
          index="03"
          category="Verified Honours"
          title="Internships & Achievements"
          subtitle="Official accreditations from Google for Developers, AICTE, and national data science competitions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {keyCredentials.map((cred, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EBE0] pb-3 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#8C827A]">
                    {cred.issuer}
                  </span>
                  <span className="font-mono text-xs text-[#D9381E] font-semibold bg-[#FDF2EE] px-2 py-0.5 border border-[#F6C1B6]">
                    {cred.gradeOrResult || cred.date}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#141413] mb-2">
                  {cred.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed mb-4">
                  {cred.description}
                </p>
                <ul className="space-y-1.5 text-xs text-[#57534E] font-sans">
                  {cred.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#D9381E] mt-0.5">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-right">
          <Link
            href="/credentials"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#D9381E] font-semibold"
          >
            <span>View Full Credentials & Certifications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Editorial Philosophy & Contact CTA
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <div className="border border-[#141413] bg-[#141413] text-[#FAF8F5] p-8 sm:p-12 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D9381E] font-semibold">
              [ 04 ] Engineering Principles
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#FAF8F5]">
              Let’s build intelligent systems that stand up to empirical verification.
            </h3>
            <p className="text-sm sm:text-base text-[#D5CFBF] leading-relaxed font-sans">
              Currently seeking applied AI, machine learning engineering, and research internship opportunities. Ready to contribute rigorous code, deep learning workflows, and production architectures.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D9381E] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#B82810] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Mithran A.</span>
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FAF8F5]/30 bg-transparent text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#FAF8F5]/10 transition-colors"
            >
              <span>Read Academic Journey</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
