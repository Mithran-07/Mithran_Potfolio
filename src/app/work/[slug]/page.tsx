import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, ExternalLink as ExternalIcon, CheckCircle2, ShieldCheck, PlayCircle } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";
import { TechnologyTag } from "@/components/TechnologyTag";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";



function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.9em] bg-[#F3EFE6] text-[#141413] px-1 py-0.5 border border-[#E7E2D8] break-words"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface CaseStudyProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${project.title} — ${PERSONAL_INFO.name} Technical Case Study`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — ${PERSONAL_INFO.name}`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const isInProgress = project.status === "IN PROGRESS";
  const hasSecurityDeepDive = Boolean(
    project.trustBoundaries ||
      project.cryptographicMechanisms ||
      project.threatModelAndAssumptions
  );
  const hasBenchmarks = Boolean(project.benchmarks && project.benchmarks.length > 0);
  const hasTesting = Boolean(
    project.testingAndValidation && project.testingAndValidation.length > 0
  );

  let sectionCounter = 4;
  const securityIdx = hasSecurityDeepDive ? String(++sectionCounter).padStart(2, "0") : null;
  const benchmarksIdx = hasBenchmarks ? String(++sectionCounter).padStart(2, "0") : null;
  const stackIdx = String(++sectionCounter).padStart(2, "0");
  const debuggingIdx = String(++sectionCounter).padStart(2, "0");
  const testingIdx = hasTesting ? String(++sectionCounter).padStart(2, "0") : null;
  const limitationsIdx = String(++sectionCounter).padStart(2, "0");

  return (
    <article className="space-y-16 max-w-5xl mx-auto">
      {/* ─────────────────────────────────────────────────────────
          Back Navigation & Header
          ───────────────────────────────────────────────────────── */}
      <div>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8C827A] hover:text-[#D9381E] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Work Archive</span>
        </Link>

        {/* Status & Category Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E2D8] pb-4 mb-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#8C827A]">
            <span className="uppercase text-[#141413] font-semibold">{project.category}</span>
            <span>•</span>
            <span>{project.period}</span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono ${
                isInProgress
                  ? "bg-[#141413] text-[#FAF8F5] border border-[#141413] font-semibold uppercase tracking-wider"
                  : "bg-[#FDF2EE] text-[#D9381E] border border-[#F6C1B6] font-medium"
              }`}
            >
              {isInProgress ? (
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9381E] inline-block animate-pulse" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" />
              )}
              <span>{project.status}</span>
            </span>
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal text-[#141413] tracking-tight leading-tight">
          {project.title}
        </h1>
        <p className="mt-4 text-base sm:text-xl text-[#57534E] leading-relaxed font-sans max-w-3xl">
          {renderInlineCode(project.subtitle)}
        </p>

        {/* Role & Links Bar */}
        <div className="mt-8 pt-6 border-t border-[#F0EBE0] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <div>
            <span className="text-[#8C827A] uppercase mr-2">Role:</span>
            <span className="text-[#141413] font-medium">{project.role}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.videoDemos &&
              project.videoDemos.map((demo, idx) => (
                <a
                  key={idx}
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D9381E] text-[#D9381E] uppercase tracking-wider hover:bg-[#D9381E] hover:text-[#FAF8F5] transition-colors"
                >
                  <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{demo.label}</span>
                </a>
              ))}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D9381E] text-[#FAF8F5] uppercase tracking-wider hover:bg-[#B82810] transition-colors"
              >
                <ExternalIcon className="w-3.5 h-3.5" />
                <span>Live Workstation</span>
              </a>
            )}
            {project.articleUrl && (
              <a
                href={project.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D9381E] text-[#D9381E] uppercase tracking-wider hover:bg-[#D9381E] hover:text-[#FAF8F5] transition-colors"
              >
                <ExternalIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Read Medium Case Study</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#141413] text-[#141413] uppercase tracking-wider hover:bg-[#141413] hover:text-[#FAF8F5] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────
          Verified Metrics Highlight
          ───────────────────────────────────────────────────────── */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#FFFFFF] border border-[#E7E2D8] p-6">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="flex flex-col min-w-0 border-l-2 border-[#D9381E] pl-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C827A]">
                {m.label}
              </span>
              <span className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] mt-1 break-words">
                {m.value}
              </span>
              {m.note && (
                <span className="font-sans text-xs text-[#57534E] mt-0.5">
                  {m.note}
                </span>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────
          Overview & Problem Statement
          ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
        <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
          <span className="text-[#D9381E] font-bold mr-1">[01]</span>
          <span>Overview & Problem</span>
        </div>
        <div className="md:col-span-8 space-y-6 text-sm sm:text-base text-[#292524] leading-relaxed">
          <p>{renderInlineCode(project.overview)}</p>
          <div className="p-5 bg-[#FFFFFF] border-l-2 border-[#D9381E] border-y border-r border-[#E7E2D8]">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#D9381E] font-semibold mb-2">
              The Critical Engineering Problem
            </h4>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {renderInlineCode(project.problemStatement)}
            </p>
          </div>
          {project.videoDemos && project.videoDemos.length > 0 && (
            <div className="p-5 bg-[#FAF8F5] border border-[#E7E2D8] space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold block">
                Demonstration Video Showcase
              </span>
              {project.videoDemos.map((demo, dIdx) => (
                <div
                  key={dIdx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#141413]">
                      <span className="font-semibold">{demo.label}</span>
                      {demo.duration && (
                        <span className="text-[#8C827A]">({demo.duration})</span>
                      )}
                    </div>
                    {demo.note && (
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        {demo.note}
                      </p>
                    )}
                  </div>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#141413] text-[#FAF8F5] font-mono text-xs uppercase tracking-wider hover:bg-[#D9381E] transition-colors shrink-0 self-start sm:self-center"
                  >
                    <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Watch Showcase</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Objectives & Responsibilities
          ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
        <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
          <span className="text-[#D9381E] font-bold mr-1">[02]</span>
          <span>Objectives & Contributions</span>
        </div>
        <div className="md:col-span-8 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="min-w-0 border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#141413]">
              Engineering Objectives
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#57534E]">
              {project.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 min-w-0">
                  <span className="text-[#D9381E] mt-0.5 shrink-0">•</span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{renderInlineCode(obj)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#141413]">
              {project.responsibilitiesHeading || "My Responsibilities"}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#57534E]">
              {project.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E] shrink-0 mt-0.5" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{renderInlineCode(resp)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          System Architecture Pipeline
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-12">
        <div className="font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-4">
          <span className="text-[#D9381E] font-bold mr-1">[03]</span>
          <span>System Pipeline</span>
        </div>
        <ArchitectureDiagram
          steps={project.architectureSteps}
          summary={project.architectureSummary}
          title={`${project.title.split("—")[0]} Architecture Pipeline`}
        />
      </section>

      {/* ─────────────────────────────────────────────────────────
          Data Handling & Model Design
          ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
        <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
          <span className="text-[#D9381E] font-bold mr-1">[04]</span>
          <span>Data Handling & Design</span>
        </div>
        <div className="md:col-span-8 space-y-6">
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold">
              Data & Storage Model
            </h4>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {renderInlineCode(project.dataHandling)}
            </p>
          </div>

          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold">
              Core Topology & Architectural Decisions
            </h4>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {renderInlineCode(project.modelDesign)}
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Security Engineering Deep Dive (When Available)
          ───────────────────────────────────────────────────────── */}
      {hasSecurityDeepDive && (
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
          <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
            <span className="text-[#D9381E] font-bold mr-1">[{securityIdx}]</span>
            <span>Security &amp; Threat Model</span>
          </div>
          <div className="md:col-span-8 space-y-6">
            {project.trustBoundaries && (
              <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#D9381E] font-semibold">
                  Trust Boundaries &amp; Security Design
                </h4>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {renderInlineCode(project.trustBoundaries)}
                </p>
              </div>
            )}

            {project.cryptographicMechanisms && (
              <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold">
                  Cryptographic Mechanisms & Key Management
                </h4>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {renderInlineCode(project.cryptographicMechanisms)}
                </p>
              </div>
            )}

            {project.authAndAuthorization && (
              <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold">
                  Authentication, Sessions & Authorization
                </h4>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {renderInlineCode(project.authAndAuthorization)}
                </p>
              </div>
            )}

            {project.dataStorageVisibility && (
              <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold">
                  Data Storage &amp; Visibility Boundaries
                </h4>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {renderInlineCode(project.dataStorageVisibility)}
                </p>
              </div>
            )}

            {project.threatModelAndAssumptions && (
              <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-6">
                <div>
                  <h4 className="font-serif text-xl font-normal text-[#141413]">
                    Realistic Threat Model & Boundary Commitments
                  </h4>
                  <p className="text-xs text-[#8C827A] font-mono mt-1">
                    Transparent security guarantees backed by code implementation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="p-4 bg-[#FAF8F5] border border-[#EFEBE3] space-y-2">
                    <span className="font-mono text-xs font-semibold text-[#141413] block">
                      In-Scope Defenses
                    </span>
                    <ul className="space-y-1.5 text-[#57534E]">
                      {project.threatModelAndAssumptions.inScope.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-[#D9381E] font-bold">✓</span>
                          <span>{renderInlineCode(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-[#FAF8F5] border border-[#EFEBE3] space-y-2">
                    <span className="font-mono text-xs font-semibold text-[#8C827A] block">
                      Out-of-Scope / Non-Defended
                    </span>
                    <ul className="space-y-1.5 text-[#57534E]">
                      {project.threatModelAndAssumptions.outOfScope.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-[#8C827A] font-bold">✕</span>
                          <span>{renderInlineCode(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {project.threatModelAndAssumptions.guarantees && (
                  <div className="p-4 bg-[#FDF2EE] border border-[#F6C1B6] text-xs font-mono text-[#D9381E] space-y-1">
                    <span className="font-bold uppercase tracking-wider block">Scoped Architectural Commitments:</span>
                    <ul className="list-disc list-inside space-y-0.5 text-[#57534E]">
                      {project.threatModelAndAssumptions.guarantees.map((g, i) => (
                        <li key={i}>{renderInlineCode(g)}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}


      {/* ─────────────────────────────────────────────────────────
          Verified Benchmarks & Empirical Results Table
          ───────────────────────────────────────────────────────── */}
      {hasBenchmarks && (
        <section className="border-t border-[#E7E2D8] pt-12">
          <div className="font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-4">
            <span className="text-[#D9381E] font-bold mr-1">[{benchmarksIdx}]</span>
            <span>Empirical Benchmarks &amp; Verification</span>
          </div>

          <div className="border border-[#E7E2D8] bg-[#FFFFFF] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E7E2D8] bg-[#FAF8F5] font-mono text-xs text-[#8C827A]">
                  <th className="py-3 px-4 font-semibold">Model / Component</th>
                  <th className="py-3 px-4 font-semibold">Evaluation Metric</th>
                  <th className="py-3 px-4 font-semibold text-[#141413]">Result / Score</th>
                  <th className="py-3 px-4 font-semibold">Experimental Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EBE0] font-mono text-xs">
                {project.benchmarks.map((b, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF8F5] transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#141413]">{renderInlineCode(b.model)}</td>
                    <td className="py-3 px-4 text-[#57534E]">{renderInlineCode(b.metric)}</td>
                    <td className="py-3 px-4 text-[#D9381E] font-bold">{renderInlineCode(b.score)}</td>
                    <td className="py-3 px-4 text-[#8C827A]">{renderInlineCode(b.note)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────
          Technology Stack
          ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
        <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
          <span className="text-[#D9381E] font-bold mr-1">[{stackIdx}]</span>
          <span>Technology Stack</span>
        </div>
        <div className="md:col-span-8">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <TechnologyTag key={tech} name={tech} variant="default" className="text-sm px-3 py-1.5" />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Challenges, Debugging & Trade-Offs
          ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
        <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
          <span className="text-[#D9381E] font-bold mr-1">[{debuggingIdx}]</span>
          <span>Debugging &amp; Trade-offs</span>
        </div>
        <div className="md:col-span-8 space-y-3">
          {project.challengesAndDebugging.map((ch, idx) => (
            <div key={idx} className="p-4 bg-[#FFFFFF] border border-[#E7E2D8] flex items-start gap-3">
              <span className="font-mono text-xs text-[#D9381E] font-semibold mt-0.5">#{idx + 1}</span>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{renderInlineCode(ch)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Testing, Validation & Code Audits
          ───────────────────────────────────────────────────────── */}
      {hasTesting && project.testingAndValidation && (
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
          <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
            <span className="text-[#D9381E] font-bold mr-1">[{testingIdx}]</span>
            <span>Testing &amp; Code Audits</span>
          </div>
          <div className="md:col-span-8 space-y-2">
            {project.testingAndValidation.map((test, idx) => (
              <div key={idx} className="p-4 bg-[#FFFFFF] border border-[#E7E2D8] flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D9381E] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{renderInlineCode(test)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────
          Limitations & Future Work
          ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[#E7E2D8] pt-12">
        <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#8C827A]">
          <span className="text-[#D9381E] font-bold mr-1">[{limitationsIdx}]</span>
          <span>Limitations &amp; Roadmap</span>
        </div>
        <div className="md:col-span-8 space-y-2">
          {project.limitationsAndFuture.map((lim, idx) => (
            <div key={idx} className="p-4 bg-[#FAF8F5] border border-[#E7E2D8] text-xs sm:text-sm text-[#57534E]">
              {renderInlineCode(lim)}
            </div>
          ))}
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          Audit Evidence & Verification Footer
          ───────────────────────────────────────────────────────── */}
      <section className="p-6 bg-[#FFFFFF] border-l-4 border-[#D9381E] border-y border-r border-[#E7E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
        <div>
          <span className="text-[#141413] font-semibold block mb-0.5">
            Audit Integrity & Evidence Basis
          </span>
          <p className="text-[#8C827A]">{renderInlineCode(project.verificationNotes)}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141413] text-[#FAF8F5] uppercase tracking-wider hover:bg-[#D9381E] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Audit Source</span>
            </a>
          )}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="pt-8 border-t border-[#E7E2D8] flex items-center justify-between font-mono text-xs">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-[#141413] hover:text-[#D9381E] font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Projects</span>
        </Link>
        <Link
          href="/credentials"
          className="inline-flex items-center gap-2 text-[#141413] hover:text-[#D9381E] font-semibold"
        >
          <span>View Credentials & Internships</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
