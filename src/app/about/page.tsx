import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, ArrowUpRight, GraduationCap, MapPin, Award, ShieldCheck, BookOpen, FileText } from "lucide-react";
import { PERSONAL_INFO, SKILL_CATEGORIES, CURRENTLY_EXPLORING } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: `About ${PERSONAL_INFO.name} — Academic Journey & Technical Approach`,
  description: `Academic background, AWS AI certification, engineering principles, and technical competencies of ${PERSONAL_INFO.name}, ${PERSONAL_INFO.degree} undergraduate at ${PERSONAL_INFO.institution}.`,
};

export default function AboutPage() {
  return (
    <div className="space-y-20 max-w-5xl mx-auto">
      {/* ─────────────────────────────────────────────────────────
          Header Section
          ───────────────────────────────────────────────────────── */}
      <section>
        <SectionHeading
          as="h1"
          index="02"
          category="Academic Background & Capabilities"
          title="About Me & Engineering Approach"
          subtitle="Artificial Intelligence and Machine Learning undergraduate at Chennai Institute of Technology and AWS Certified AI Practitioner focused on practical, reliable, and explainable AI software systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Main Narrative */}
          <div className="md:col-span-8 space-y-6 text-base sm:text-lg text-[#292524] leading-relaxed">
            {PERSONAL_INFO.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Academic Snapshot Card */}
          <div className="md:col-span-4 border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4 font-mono text-xs">
            <div className="border-b border-[#F0EBE0] pb-3">
              <span className="text-[#8C827A] uppercase tracking-wider block mb-1">
                Academic Standing
              </span>
              <h3 className="font-serif text-lg text-[#141413] font-medium leading-snug">
                {PERSONAL_INFO.degree}
              </h3>
            </div>

            <div className="space-y-2.5 text-[#57534E]">
              <div className="flex items-start gap-2">
                <GraduationCap className="w-4 h-4 text-[#D9381E] shrink-0 mt-0.5" />
                <span>{PERSONAL_INFO.institution}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8C827A] shrink-0 mt-0.5" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Award className="w-4 h-4 text-[#D9381E] shrink-0 mt-0.5" />
                <span>{PERSONAL_INFO.semester} ({PERSONAL_INFO.timeline})</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9381E] shrink-0 mt-0.5" />
                <span>AWS Certified AI Practitioner (AIF-C01)</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F0EBE0] space-y-3 text-[#8C827A]">
              <p>Email: {PERSONAL_INFO.email}</p>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#141413] text-[#FAF8F5] uppercase tracking-wider hover:bg-[#D9381E] transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Résumé</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Core Engineering Principles
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16">
        <div className="font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-4">
          <span className="text-[#D9381E] font-bold mr-1">[01]</span>
          <span>Core Engineering Principles</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PERSONAL_INFO.principles.map((p, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-bold text-[#D9381E] block mb-3">
                  0{idx + 1} {"//"} RULE
                </span>
                <h4 className="font-serif text-xl font-medium text-[#141413] mb-3">
                  {p.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Currently Exploring — Ongoing Self-Study
          ───────────────────────────────────────────────────────── */}
      <section id="exploring" className="border-t border-[#E7E2D8] pt-16 space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-2">
              <span className="text-[#D9381E] font-bold mr-1">[02]</span>
              <span>Ongoing Self-Study &amp; Research (Not Completed Certifications)</span>
            </div>
            <h3 className="font-serif text-3xl font-normal text-[#141413] flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-[#D9381E]" />
              <span>Currently Exploring</span>
            </h3>
            <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
              Active books, lecture series, coursework, and technical fundamentals under active study alongside undergraduate engineering work.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CURRENTLY_EXPLORING.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-5 flex flex-col justify-between space-y-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EBE0] pb-2 mb-2.5 font-mono text-[11px]">
                  <span className="text-[#D9381E] font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-[#8C827A]">Ongoing Self-Study</span>
                </div>
                <h4 className="font-serif text-lg font-medium text-[#141413]">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#8C827A] pt-1">
                {item.source}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Technical Competencies & Demonstrated Skills
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16 space-y-10">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-2">
            <span className="text-[#D9381E] font-bold mr-1">[03]</span>
            <span>Skill Architecture</span>
          </div>
          <h3 className="font-serif text-3xl font-normal text-[#141413]">
            Technical Skills &amp; Ongoing Learning
          </h3>
          <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
            Derived directly from verified repositories and engineering projects, distinguishing individually demonstrated skills from project-level exposure and ongoing study.
          </p>
        </div>

        <div className="space-y-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#F0EBE0] pb-3 gap-2">
                <div>
                  <h4 className="font-serif text-xl font-medium text-[#141413]">
                    {cat.name}
                  </h4>
                  <p className="text-xs text-[#8C827A] font-sans">{cat.description}</p>
                </div>
                <span className="font-mono text-[11px] text-[#8C827A]">
                  {cat.skills.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 bg-[#FAF8F5] border border-[#EFEBE3] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-semibold text-[#141413]">
                        {skill.name}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 border shrink-0 ${
                          skill.level === "Individually Demonstrated"
                            ? "bg-[#FDF2EE] text-[#D9381E] border-[#F6C1B6]"
                            : skill.level === "Project-Level Exposure"
                              ? "bg-[#F3EFE6] text-[#141413] border-[#D5CFBF]"
                              : "bg-[#FFFFFF] text-[#57534E] border-[#E7E2D8]"
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {skill.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Navigation Footer
          ───────────────────────────────────────────────────────── */}
      <div className="pt-8 border-t border-[#E7E2D8] flex items-center justify-between font-mono text-xs">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-[#141413] hover:text-[#D9381E] font-semibold"
        >
          <span>Explore Selected Work</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/credentials"
          className="inline-flex items-center gap-1.5 text-[#141413] hover:text-[#D9381E] font-semibold"
        >
          <span>View Experience &amp; Credentials</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
