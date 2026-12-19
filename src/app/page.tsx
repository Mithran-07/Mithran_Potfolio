import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Mail, MapPin, ShieldCheck, BookOpen, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL_INFO, PROJECTS, CREDENTIALS, CURRENTLY_EXPLORING } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Marquee } from "@/components/Marquee";
import { TechnologyTag } from "@/components/TechnologyTag";


export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const professionalCerts = CREDENTIALS.filter((c) => c.type === "ProfessionalCertification");
  const eventExperiences = CREDENTIALS.filter((c) => c.type === "Event" || c.type === "Startup");
  const virtualInternships = CREDENTIALS.filter((c) => c.type === "Internship");

  return (
    <div className="space-y-24 md:space-y-32">
      {/* ─────────────────────────────────────────────────────────
          Hero Section — Editorial Typography & Positioning
          ───────────────────────────────────────────────────────── */}
      <section className="pt-4 sm:pt-7 md:pt-8 border-b border-[#E7E2D8] pb-12 md:pb-16">
        {/* Top Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-[#8C827A] mb-5 pb-3 border-b border-[#F0EBE0]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D9381E] inline-block animate-pulse" />
            <span className="text-[#141413] font-semibold">{PERSONAL_INFO.availability}</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span>CIT Chennai • B.E. CSE (AI &amp; ML)</span>
            <span>•</span>
            <span>{PERSONAL_INFO.timeline}</span>
          </div>
        </div>

        {/* Large Editorial Headline */}
        <div className="space-y-4 max-w-5xl">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-normal text-[#141413] tracking-tight leading-[0.95]">
            {PERSONAL_INFO.name}
          </h1>
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#57534E] leading-snug">
            {PERSONAL_INFO.role}
          </p>
          <p className="font-mono text-xs sm:text-sm tracking-wide text-[#8C827A]">
            {PERSONAL_INFO.specialization}
          </p>
        </div>

        {/* Grounded Bio & Verified Snapshot */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8 space-y-4 text-base sm:text-lg text-[#57534E] leading-relaxed">
            <p>{PERSONAL_INFO.heroIntro}</p>
            <p className="text-sm sm:text-base text-[#8C827A]">
              Recent work spans policy-gated agent security gateways in VerityOps AI (v0.2.0), a 15-command Studio editor in Clipsona V2, fail-closed five-gate verification in AutoHeal AI (in progress), semantic Git integration analysis in MergeFlow AI, and calibrated dermoscopy benchmarks in DermAI V2.
            </p>
          </div>

          {/* Certification & Reported Project Metrics */}
          <div className="md:col-span-4 flex flex-col space-y-4 pt-2 font-mono text-xs">
            <div className="p-4 bg-[#FFFFFF] border border-[#E7E2D8] space-y-3">
              <span className="text-[#8C827A] uppercase tracking-wider block">
                Verified Credentials &amp; Evidence
              </span>
              <div className="border-b border-[#F0EBE0] pb-2.5">
                <p className="font-serif text-xl text-[#141413] font-medium">
                  AWS Certified AI Practitioner
                </p>
                <p className="text-[#D9381E] text-[11px] font-semibold mt-0.5">
                  AIF-C01 • Issued Dec 2026
                </p>
              </div>
              <div className="border-b border-[#F0EBE0] pb-2.5">
                <p className="font-serif text-2xl text-[#141413] font-medium">424 / 476 Tests</p>
                <p className="text-[#57534E] text-[11px] mt-0.5">
                  Reported repo suites: VerityOps AI &amp; Clipsona V2
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#141413] font-medium">0.9592 ROC-AUC</p>
                <p className="text-[#57534E] text-[11px] mt-0.5">
                  DermAI V2 • HAM10000 Test Macro AUC (Reported)
                </p>
              </div>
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
        <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#D9381E] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#141413] bg-[#FFFFFF] text-[#141413] text-xs font-mono uppercase tracking-wider hover:bg-[#F3EFE6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <FileText className="w-4 h-4 text-[#D9381E]" />
            <span>View Résumé</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#E7E2D8] bg-transparent text-[#141413] text-xs font-mono uppercase tracking-wider hover:border-[#141413] hover:bg-[#F3EFE6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#E7E2D8] bg-transparent text-[#141413] text-xs font-mono uppercase tracking-wider hover:border-[#D9381E] hover:text-[#D9381E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
          </Link>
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
          title="Engineered Systems & Prototypes"
          subtitle="Six featured engineering systems spanning agentic AI policy gateways, multimodal Studio editing, controlled verification, semantic merge reconciliation, computational dermatology, and zero-knowledge security."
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
            <span>View All {PROJECTS.length} Documented Projects in Archive (Including ClearFlow TN &amp; BioPatch)</span>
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
          subtitle="Core engineering domains anchored in verified repository code, empirical evaluations, AWS AI foundational certification, and full-stack prototypes."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4">
            <span className="font-mono text-xs font-bold text-[#D9381E]">01 — AGENTIC AI &amp; GENERATIVE AI</span>
            <h3 className="font-serif text-2xl font-normal text-[#141413]">
              Agentic AI &amp; Generative AI
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Stateful LangGraph workflows, schema-constrained LLM integration, bounded agent controllers, local Ollama inference, Amazon Bedrock &amp; AWS AI practitioner foundations.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <TechnologyTag name="LangGraph" />
              <TechnologyTag name="Ollama" />
              <TechnologyTag name="AWS AI (AIF-C01)" />
              <TechnologyTag name="MCP" />
            </div>
          </div>

          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4">
            <span className="font-mono text-xs font-bold text-[#D9381E]">02 — AI SECURITY &amp; RELIABILITY</span>
            <h3 className="font-serif text-2xl font-normal text-[#141413]">
              AI Security &amp; Software Reliability
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Default-deny policy enforcement, scoped human approvals, atomic SQLite &amp; SHA-256 receipts, isolated Docker grading sandboxes, client cryptography, and OpenTelemetry tracing.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <TechnologyTag name="Policy Gateways" />
              <TechnologyTag name="Docker Sandboxes" />
              <TechnologyTag name="OpenTelemetry" />
              <TechnologyTag name="Pytest / Playwright" />
            </div>
          </div>

          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4">
            <span className="font-mono text-xs font-bold text-[#D9381E]">03 — MULTIMODAL AI &amp; APPLIED ML</span>
            <h3 className="font-serif text-2xl font-normal text-[#141413]">
              Multimodal AI &amp; Applied Machine Learning
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Acoustic pulse &amp; shot-boundary media pipelines, 15-command FFmpeg rendering, calibrated PyTorch vision models, Grad-CAM attribution, and FastAPI/React full-stack systems.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <TechnologyTag name="PyTorch" />
              <TechnologyTag name="OpenCV" />
              <TechnologyTag name="librosa" />
              <TechnologyTag name="FFmpeg" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Certifications, Events & Virtual Internships Preview
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <SectionHeading
          index="03"
          category="Certifications, Events & Learning"
          title="Credentials & Community Experience"
          subtitle="Verified AWS AI certification alongside developer conference participation (DevFest Coimbatore), startup ecosystem exposure (10-Hour Startup), and AICTE virtual learning programs."
        />

        {/* AWS Professional Certification Spotlight */}
        {professionalCerts.map((cert, idx) => (
          <div
            key={idx}
            className="mb-8 border border-[#141413] bg-[#FAF8F5] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 text-[#D9381E] font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Professional Certification</span>
                </span>
                <span className="text-[#8C827A]">•</span>
                <span className="text-[#8C827A]">{cert.issuer}</span>
                {cert.credentialCode && (
                  <>
                    <span className="text-[#8C827A]">•</span>
                    <span className="text-[#141413] font-semibold">{cert.credentialCode}</span>
                  </>
                )}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413]">
                {cert.title}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{cert.description}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#8C827A]">
                <span>Issued: {cert.date}</span>
                {cert.expirationDate && <span>Valid Until: {cert.expirationDate}</span>}
                {cert.validationCode && (
                  <span className="text-[#141413]">Validation Code: {cert.validationCode}</span>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#141413] text-[#FAF8F5] uppercase tracking-wider hover:bg-[#D9381E] transition-colors"
                >
                  <span>Verify on AWS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <Link
                href="/credentials#certifications"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#141413] text-[#141413] uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors"
              >
                <span>Credential Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}

        {/* Events Cards (DevFest Coimbatore 2026 & 10-Hour Startup) */}
        <div className="space-y-8 mb-8">
          {eventExperiences.map((event, idx) => (
            <div
              key={idx}
              className="border border-[#141413] bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EBE0] pb-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
                  <span className="text-[#D9381E] font-semibold">{event.gradeOrResult}</span>
                  <span>•</span>
                  <span>{event.date}</span>
                  {event.time && (
                    <>
                      <span>•</span>
                      <span>{event.time}</span>
                    </>
                  )}
                </div>
                {event.location && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#141413] bg-[#FAF8F5] px-2.5 py-0.5 border border-[#E7E2D8]">
                    <MapPin className="w-3 h-3 text-[#D9381E]" />
                    <span>{event.location}</span>
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413]">
                  {event.title}
                </h3>
                <p className="font-mono text-xs text-[#8C827A]">
                  Organized by {event.issuer}
                  {event.sponsor ? ` · Sponsored by ${event.sponsor.name}` : ""}
                  {event.growthPartner ? ` · Growth Partner: ${event.growthPartner}` : ""}
                </p>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed pt-1 max-w-4xl">
                  {event.description}
                </p>
              </div>

              {event.photos && event.photos.length > 0 && (
                <div
                  className={
                    event.photos.length === 1
                      ? "max-w-2xl pt-1"
                      : "grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2"
                  }
                >
                  {event.photos.slice(0, 3).map((photo, pIdx) => {
                    const isPortraitOrCert =
                      photo.height > photo.width || photo.src.includes("certificate");
                    return (
                      <figure
                        key={pIdx}
                        className="border border-[#E7E2D8] bg-[#FAF8F5] overflow-hidden"
                      >
                        <div className="relative aspect-[4/3] w-full bg-[#F7F4EC]">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes={
                              event.photos && event.photos.length === 1
                                ? "(max-width: 768px) 100vw, 672px"
                                : "(max-width: 640px) 100vw, 33vw"
                            }
                            className={isPortraitOrCert ? "object-contain p-1.5" : "object-cover"}
                          />
                        </div>
                        <figcaption className="p-3 font-mono text-[11px] text-[#57534E] leading-relaxed border-t border-[#EFEBE3]">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#57534E] font-sans">
                {event.highlights.slice(0, 3).map((h, i) => (
                  <li
                    key={i}
                    className="p-3 bg-[#FAF8F5] border border-[#EFEBE3] flex items-start gap-2"
                  >
                    <span className="text-[#D9381E] mt-0.5">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-t border-[#F0EBE0] flex justify-end">
                <Link
                  href="/credentials#events-experience"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#D9381E] font-semibold transition-colors"
                >
                  <span>View Event &amp; Certification Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Virtual Internships (Structured Learning Programs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {virtualInternships.map((cred, idx) => (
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
            <span>View Full Experience &amp; Credentials</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Currently Exploring — Ongoing Self-Study
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E7E2D8] pb-5 mb-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-2">
              <span className="text-[#D9381E] font-semibold">[04]</span>
              <span>Ongoing Self-Study (Not Completed Certifications)</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#141413]">
              Currently Exploring
            </h2>
          </div>
          <Link
            href="/about#exploring"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#D9381E] font-semibold"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D9381E]" />
            <span>Study Breakdown on About</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CURRENTLY_EXPLORING.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-5 flex flex-col justify-between space-y-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#8C827A] mb-1.5">
                  <span className="text-[#D9381E] font-semibold">{item.category}</span>
                  <span>Ongoing Study</span>
                </div>
                <h3 className="font-serif text-lg font-medium text-[#141413] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#8C827A] pt-2 border-t border-[#F0EBE0] block">
                {item.source}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Editorial Philosophy & Contact CTA
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <div className="border border-[#141413] bg-[#141413] text-[#FAF8F5] p-8 sm:p-12 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D9381E] font-semibold">
              [ 05 ] Engineering Principles
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#FAF8F5]">
              Let’s build practical, reliable AI software systems.
            </h3>
            <p className="text-sm sm:text-base text-[#D5CFBF] leading-relaxed font-sans">
              AI/ML undergraduate and AWS Certified AI Practitioner seeking AI/ML, Generative AI, and Agentic AI engineering internship opportunities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D9381E] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#B82810] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact {PERSONAL_INFO.name}</span>
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FAF8F5]/30 bg-transparent text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#FAF8F5]/10 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>View Résumé</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FAF8F5]/20 bg-transparent text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#FAF8F5]/10 transition-colors"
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
