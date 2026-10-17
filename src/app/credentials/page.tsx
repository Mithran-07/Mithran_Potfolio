import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowUpRight, Award, CheckCircle2, ShieldCheck, GraduationCap, Briefcase, FileBadge } from "lucide-react";
import { CREDENTIALS, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Credentials & Internships — Mithran A.",
  description: "Verified academic background, Google for Developers supported AICTE internships (Grade-O Outstanding), AWS certifications, and hackathon milestones.",
};

export default function CredentialsPage() {
  const internships = CREDENTIALS.filter((c) => c.type === "Internship");
  const certifications = CREDENTIALS.filter((c) => c.type === "Certification");
  const hackathons = CREDENTIALS.filter((c) => c.type === "Hackathon");
  const academic = CREDENTIALS.filter((c) => c.type === "Academic");

  return (
    <div className="space-y-20 max-w-5xl mx-auto">
      <SectionHeading
        index="03"
        category="Accreditations & Honors"
        title="Verified Credentials"
        subtitle="Empirical record of completed virtual engineering internships, cloud certifications, and competitive hackathon achievements."
      />

      {/* ─────────────────────────────────────────────────────────
          Internships Section (AICTE & Google for Developers)
          ───────────────────────────────────────────────────────── */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-[#E7E2D8] pb-3">
          <Briefcase className="w-5 h-5 text-[#D9381E]" />
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Virtual Engineering Internships
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internships.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EBE0] pb-3 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#8C827A]">
                    {item.issuer}
                  </span>
                  <span className="font-mono text-xs text-[#D9381E] font-bold bg-[#FDF2EE] px-2 py-0.5 border border-[#F6C1B6]">
                    {item.gradeOrResult}
                  </span>
                </div>

                <h4 className="font-serif text-2xl font-normal text-[#141413] mb-1">
                  {item.title}
                </h4>
                <span className="font-mono text-xs text-[#8C827A] block mb-4">
                  Period: {item.date}
                </span>

                <p className="text-sm text-[#57534E] leading-relaxed mb-4">
                  {item.description}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-[#57534E]">
                  {item.highlights.map((h, i) => (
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
      </section>

      {/* ─────────────────────────────────────────────────────────
          Hackathons & Competitive Benchmarks
          ───────────────────────────────────────────────────────── */}
      <section className="space-y-8 border-t border-[#E7E2D8] pt-16">
        <div className="flex items-center gap-3 border-b border-[#E7E2D8] pb-3">
          <Award className="w-5 h-5 text-[#D9381E]" />
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Hackathons & Engineering Competitions
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hackathons.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EBE0] pb-3 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#8C827A]">
                    {item.issuer}
                  </span>
                  <span className="font-mono text-xs text-[#141413] font-medium bg-[#F3EFE6] px-2 py-0.5 border border-[#E7E2D8]">
                    {item.gradeOrResult}
                  </span>
                </div>

                <h4 className="font-serif text-2xl font-normal text-[#141413] mb-1">
                  {item.title}
                </h4>
                <span className="font-mono text-xs text-[#8C827A] block mb-4">
                  Date: {item.date}
                </span>

                <p className="text-sm text-[#57534E] leading-relaxed mb-4">
                  {item.description}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-[#57534E]">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Technical Certifications
          ───────────────────────────────────────────────────────── */}
      <section className="space-y-8 border-t border-[#E7E2D8] pt-16">
        <div className="flex items-center gap-3 border-b border-[#E7E2D8] pb-3">
          <FileBadge className="w-5 h-5 text-[#D9381E]" />
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Verified Certifications
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EBE0] pb-2 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8C827A]">
                    {item.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-[#8C827A]">{item.date}</span>
                </div>

                <h4 className="font-serif text-xl font-normal text-[#141413] mb-2">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-3">
                  {item.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[#8C827A]">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#D9381E]">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Academic Degree Standing
          ───────────────────────────────────────────────────────── */}
      <section className="space-y-8 border-t border-[#E7E2D8] pt-16">
        <div className="flex items-center gap-3 border-b border-[#E7E2D8] pb-3">
          <GraduationCap className="w-5 h-5 text-[#D9381E]" />
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Academic Degree Accreditation
          </h3>
        </div>

        <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#F0EBE0] pb-4 mb-4 gap-2">
            <div>
              <h4 className="font-serif text-2xl font-normal text-[#141413]">
                {PERSONAL_INFO.degree}
              </h4>
              <p className="font-sans text-sm text-[#57534E] mt-0.5">
                {PERSONAL_INFO.institution}, Chennai, Tamil Nadu
              </p>
            </div>
            <div className="font-mono text-xs text-[#D9381E] font-semibold bg-[#FDF2EE] px-2.5 py-1 border border-[#F6C1B6] self-start sm:self-auto">
              Cumulative CGPA: {PERSONAL_INFO.cgpa}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 font-mono text-xs text-[#57534E]">
            <div className="p-3 bg-[#FAF8F5] border border-[#EFEBE3]">
              <span className="text-[#8C827A] block mb-1">STUDY PERIOD</span>
              <span className="text-[#141413] font-semibold">{PERSONAL_INFO.timeline}</span>
            </div>
            <div className="p-3 bg-[#FAF8F5] border border-[#EFEBE3]">
              <span className="text-[#8C827A] block mb-1">CURRENT STATUS</span>
              <span className="text-[#141413] font-semibold">{PERSONAL_INFO.semester}</span>
            </div>
            <div className="p-3 bg-[#FAF8F5] border border-[#EFEBE3]">
              <span className="text-[#8C827A] block mb-1">STUDENT ID / AFFILIATION</span>
              <span className="text-[#141413] font-semibold">24AM0058 • CIT Chennai</span>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Banner */}
      <div className="p-5 bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-between font-mono text-xs text-[#57534E]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D9381E]" />
          <span>Every certificate and internship corresponds directly to official AICTE, Google, and university records.</span>
        </div>
        <a
          href={PERSONAL_INFO.resumePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D9381E] hover:underline shrink-0"
        >
          View in Resume PDF
        </a>
      </div>
    </div>
  );
}
