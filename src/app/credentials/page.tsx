import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { Award, CheckCircle2, ShieldCheck, GraduationCap, Briefcase, FileBadge, Compass, MapPin, ArrowUpRight } from "lucide-react";
import { CREDENTIALS, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: `Experience & Credentials — ${PERSONAL_INFO.name}`,
  description: `Startup ecosystem exposure, Google for Developers supported AICTE virtual internships, educational courses, hackathon prototypes, and academic background of ${PERSONAL_INFO.name}.`,
};

export default function CredentialsPage() {
  const startupExperiences = CREDENTIALS.filter((c) => c.type === "Startup");
  const internships = CREDENTIALS.filter((c) => c.type === "Internship");
  const certifications = CREDENTIALS.filter((c) => c.type === "Certification");
  const hackathons = CREDENTIALS.filter((c) => c.type === "Hackathon");

  return (
    <div className="space-y-20 max-w-5xl mx-auto">
      <SectionHeading
        as="h1"
        index="03"
        category="Experience & Learning"
        title="Experience & Credentials"
        subtitle="Startup ecosystem exposure, structured AICTE virtual learning programs, educational courses, hackathon prototypes, and undergraduate academic standing."
      />

      {/* ─────────────────────────────────────────────────────────
          Startup Ecosystem & Entrepreneurship Exposure
          ───────────────────────────────────────────────────────── */}
      <section id="startup-experience" className="space-y-8 scroll-mt-24">
        <div className="flex items-center gap-3 border-b border-[#E7E2D8] pb-3">
          <Compass className="w-5 h-5 text-[#D9381E]" />
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Startup Ecosystem &amp; Entrepreneurship Exposure
          </h3>
        </div>

        <div className="space-y-6">
          {startupExperiences.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#141413] bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EBE0] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#8C827A]">
                  {item.issuer}
                </span>
                <span className="font-mono text-xs text-[#D9381E] font-bold bg-[#FDF2EE] px-2.5 py-0.5 border border-[#F6C1B6]">
                  {item.gradeOrResult || "Entrepreneurship Exposure"}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413]">
                  {item.title}
                </h4>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#8C827A]">
                  <span>Date: {item.date}</span>
                  {item.time && (
                    <>
                      <span>•</span>
                      <span>{item.time}</span>
                    </>
                  )}
                  {item.location && (
                    <>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 text-[#57534E]">
                        <MapPin className="w-3.5 h-3.5 text-[#D9381E]" />
                        <span>{item.location}</span>
                      </span>
                    </>
                  )}
                </div>
              </div>

              {item.photos && item.photos.length > 0 && (
                <div
                  className={
                    item.photos.length === 1
                      ? "max-w-3xl pt-1"
                      : "pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  }
                >
                  {item.photos.map((photo, pIdx) => (
                    <figure
                      key={pIdx}
                      className="border border-[#E7E2D8] bg-[#FAF8F5] overflow-hidden"
                    >
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes={
                            item.photos && item.photos.length === 1
                              ? "(max-width: 768px) 100vw, 768px"
                              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          }
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-3 font-mono text-[11px] text-[#57534E] leading-relaxed border-t border-[#EFEBE3]">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {item.description}
              </p>

              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#8C827A] block">
                  Key Learning Outcomes
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[#57534E]">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.juryProfiles && item.juryProfiles.length > 0 && (
                <div className="pt-4 border-t border-[#F0EBE0] space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8C827A] block">
                    Industry Exposure — Event Jury
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {item.juryProfiles.map((juror, jIdx) => (
                      <div
                        key={jIdx}
                        className="p-4 bg-[#FAF8F5] border border-[#E7E2D8] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-lg font-medium text-[#141413]">
                            {juror.name}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#D9381E]">
                            {juror.role}
                          </span>
                        </div>
                        <p className="text-xs text-[#57534E] leading-relaxed">
                          {juror.background}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {item.sponsor && (
                <div className="pt-4 border-t border-[#F0EBE0] space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8C827A] block">
                    Event Sponsor &amp; Founding Team Interactions
                  </span>
                  <div className="p-4 bg-[#FAF8F5] border border-[#E7E2D8] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif text-lg font-medium text-[#141413]">
                        {item.sponsor.name} — Event Sponsor
                      </span>
                      <a
                        href={item.sponsor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#D9381E] hover:underline"
                      >
                        <span>first.new</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {item.sponsor.description}
                    </p>
                  </div>
                </div>
              )}

              {(item.growthPartner || item.eventUrl) && (
                <div className="pt-4 border-t border-[#F0EBE0] flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#8C827A]">
                  <div>
                    <span>Organizers: </span>
                    <span className="text-[#141413]">{item.issuer}</span>
                    {item.growthPartner && (
                      <>
                        <span> • Growth Partner: </span>
                        <span className="text-[#141413]">{item.growthPartner}</span>
                      </>
                    )}
                  </div>
                  {item.eventUrl && (
                    <a
                      href={item.eventUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#141413] hover:text-[#D9381E] font-medium transition-colors"
                    >
                      <span>Official Event Listing</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          Virtual Internships (Structured Learning Programs)
          ───────────────────────────────────────────────────────── */}
      <section className="space-y-8 border-t border-[#E7E2D8] pt-16">
        <div className="flex items-center gap-3 border-b border-[#E7E2D8] pb-3">
          <Briefcase className="w-5 h-5 text-[#D9381E]" />
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Virtual Internships &amp; Structured Learning Programs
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
            Hackathon Prototypes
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
            Educational Courses &amp; Learning Activities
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
            Academic Education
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
              Undergraduate Program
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
              <span className="text-[#8C827A] block mb-1">LOCATION</span>
              <span className="text-[#141413] font-semibold">{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Banner */}
      <div className="p-5 bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-between font-mono text-xs text-[#57534E]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D9381E] shrink-0" />
          <span>AICTE virtual internships are structured learning programs (non-employment); independent builds and hackathon entries represent student project development.</span>
        </div>
      </div>
    </div>
  );
}
