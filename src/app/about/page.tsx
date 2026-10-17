import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, ArrowUpRight, FileText, CheckCircle2, GraduationCap, MapPin, Award } from "lucide-react";
import { PERSONAL_INFO, SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { TechnologyTag } from "@/components/TechnologyTag";

export const metadata: Metadata = {
  title: "About Mithran A. — Academic Journey & Technical Approach",
  description: "Academic journey, engineering principles, and technical competencies of Mithran A., undergraduate in AI & ML at Chennai Institute of Technology.",
};

export default function AboutPage() {
  return (
    <div className="space-y-20 max-w-5xl mx-auto">
      {/* ─────────────────────────────────────────────────────────
          Header Section
          ───────────────────────────────────────────────────────── */}
      <section>
        <SectionHeading
          index="02"
          category="Curriculum & Philosophy"
          title="Academic Journey & Approach"
          subtitle="Grounded in empirical machine learning research, software systems engineering, and disciplined academic coursework at Chennai Institute of Technology."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Main Narrative */}
          <div className="md:col-span-8 space-y-6 text-base sm:text-lg text-[#292524] leading-relaxed">
            {PERSONAL_INFO.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#D9381E] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Download Official Resume (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>
              <a
                href={PERSONAL_INFO.resumeDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#E7E2D8] text-xs font-mono text-[#57534E] hover:text-[#141413] hover:border-[#141413] transition-colors"
              >
                <span>Google Drive Mirror</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Academic Snapshot Card */}
          <div className="md:col-span-4 border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4 font-mono text-xs">
            <div className="border-b border-[#F0EBE0] pb-3">
              <span className="text-[#8C827A] uppercase tracking-wider block mb-1">
                Academic Standing
              </span>
              <h3 className="font-serif text-xl text-[#141413] font-medium">
                {PERSONAL_INFO.degree}
              </h3>
            </div>

            <div className="space-y-2 text-[#57534E]">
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
                <span>CGPA: {PERSONAL_INFO.cgpa} • {PERSONAL_INFO.semester}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F0EBE0] space-y-1 text-[#8C827A]">
              <p>Duration: {PERSONAL_INFO.timeline}</p>
              <p>Email: {PERSONAL_INFO.academicEmail}</p>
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
                  0{idx + 1} // RULE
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
          Technical Competencies & Demonstrated Skills
          ───────────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7E2D8] pt-16 space-y-10">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#8C827A] mb-2">
            <span className="text-[#D9381E] font-bold mr-1">[02]</span>
            <span>Skill Architecture</span>
          </div>
          <h3 className="font-serif text-3xl font-normal text-[#141413]">
            Verified Competencies & Demonstrated Stack
          </h3>
          <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
            Organized into verified operational domains based on repository commits, laboratory experiments, and coursework.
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
                  {cat.skills.length} verified technologies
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
                        className={`text-[10px] font-mono px-1.5 py-0.5 border ${
                          skill.level === "Core / Demonstrated"
                            ? "bg-[#FDF2EE] text-[#D9381E] border-[#F6C1B6]"
                            : "bg-[#F3EFE6] text-[#57534E] border-[#E7E2D8]"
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
          <span>View Verified Credentials</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
