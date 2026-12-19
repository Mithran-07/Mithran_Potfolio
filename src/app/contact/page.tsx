"use client";

import React, { useState } from "react";
import { Mail, MapPin, Copy, Check, ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolio";

import { SectionHeading } from "@/components/SectionHeading";

export default function ContactPage() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const copyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(PERSONAL_INFO.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = PERSONAL_INFO.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.pointerEvents = "none";
        document.body.appendChild(textarea);
        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setCopyStatus(copied ? "copied" : "error");
    setTimeout(() => setCopyStatus("idle"), 2500);
  };

  return (
    <div className="space-y-16 max-w-5xl mx-auto">
      <SectionHeading
        as="h1"
        index="05"
        category="Direct Correspondence"
        title="Professional Contact"
        subtitle="Open to AI/ML, Generative AI, and Agentic AI engineering internship opportunities and practical AI system collaborations."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Inquiries */}
        <div className="md:col-span-7 space-y-6">
          <div className="border border-[#141413] bg-[#141413] text-[#FAF8F5] p-8 sm:p-10 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D9381E] font-semibold block">
              Direct Primary Channel
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#FAF8F5]">
              Let&apos;s talk about building reliable AI software systems.
            </h3>
            <p className="text-sm sm:text-base text-[#D5CFBF] leading-relaxed font-sans">
              Whether you are recruiting for an AI/ML, Generative AI, or Agentic AI engineering internship, building multimodal AI products, or exploring AI security and reliability workflows, feel free to reach out directly via email or inspect my résumé.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D9381E] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#B82810] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email Directly</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={
                  copyStatus === "copied"
                    ? "Email address copied to clipboard"
                    : copyStatus === "error"
                      ? `Could not copy automatically. Email address is ${PERSONAL_INFO.email}`
                      : "Copy email address to clipboard"
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#FAF8F5]/30 bg-transparent text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#FAF8F5]/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
              >
                {copyStatus === "copied" ? (
                  <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {copyStatus === "copied"
                    ? "Email Copied!"
                    : copyStatus === "error"
                      ? "Copy Failed — Use Mail Link"
                      : "Copy Email"}
                </span>
              </button>
              <span className="sr-only" aria-live="polite">
                {copyStatus === "copied"
                  ? "Email address copied to clipboard."
                  : copyStatus === "error"
                    ? `Unable to copy automatically. Please email ${PERSONAL_INFO.email}.`
                    : ""}
              </span>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#FAF8F5]/30 bg-transparent text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#FAF8F5]/10 transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View Résumé</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>
          </div>

          {/* Academic Affiliation Note (No institutional email, phone, or student ID exposed) */}
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-2 font-mono text-xs">
            <span className="text-[#8C827A] uppercase tracking-wider block font-semibold">
              Academic Affiliation &amp; Certification
            </span>
            <p className="font-serif text-base text-[#141413]">
              {PERSONAL_INFO.institution}
            </p>
            <p className="text-[#57534E]">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.timeline}
            </p>
            <p className="text-[#D9381E] font-medium pt-1">
              AWS Certified AI Practitioner (AIF-C01)
            </p>
          </div>
        </div>

        {/* Right Column: Verified Networks & Details */}
        <div className="md:col-span-5 space-y-4">
          {/* Details Box */}
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-4 font-mono text-xs">
            <span className="text-[#8C827A] uppercase tracking-wider block mb-2 font-semibold">
              Contact Coordinates
            </span>

            <div className="space-y-4 divide-y divide-[#F0EBE0]">
              <div className="flex items-center justify-between pt-1">
                <span className="text-[#8C827A]">Location:</span>
                <span className="text-[#141413] font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D9381E]" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-[#8C827A]">Primary Email:</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-[#141413] hover:text-[#D9381E] font-medium truncate max-w-[210px]"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-[#8C827A]">Current Status:</span>
                <span className="text-[#D9381E] font-semibold bg-[#FDF2EE] px-2 py-0.5 border border-[#F6C1B6]">
                  Open to Internships
                </span>
              </div>
            </div>
          </div>

          {/* External Verified Profiles */}
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-3 font-mono text-xs">
            <span className="text-[#8C827A] uppercase tracking-wider block mb-2 font-semibold">
              Profiles, Writing &amp; Résumé
            </span>

            <div className="space-y-2">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[#141413] bg-[#FAF8F5] hover:bg-[#141413] hover:text-[#FAF8F5] transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#D9381E]" />
                  <span className="font-medium">View Résumé</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[#EFEBE3] hover:border-[#141413] hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <LinkedinIcon className="w-4 h-4 text-[#0077b5]" />
                  <span className="text-[#141413] font-medium">LinkedIn Profile</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C827A]" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[#EFEBE3] hover:border-[#141413] hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <GithubIcon className="w-4 h-4 text-[#141413]" />
                  <span className="text-[#141413] font-medium">GitHub Repositories</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C827A]" />
              </a>

              <a
                href={PERSONAL_INFO.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[#EFEBE3] hover:border-[#141413] hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-sm">M</span>
                  <span className="text-[#141413] font-medium">Medium Technical Writing</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C827A]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
