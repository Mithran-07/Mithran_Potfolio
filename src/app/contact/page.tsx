"use client";

import React, { useState } from "react";
import { Mail, FileText, Phone, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolio";

import { SectionHeading } from "@/components/SectionHeading";

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <div className="space-y-16 max-w-5xl mx-auto">
      <SectionHeading
        index="05"
        category="Direct Correspondence"
        title="Professional Contact"
        subtitle="Open to applied AI engineering roles, deep learning research internships, and technical collaboration."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Inquiries */}
        <div className="md:col-span-7 space-y-6">
          <div className="border border-[#141413] bg-[#141413] text-[#FAF8F5] p-8 sm:p-10 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D9381E] font-semibold block">
              Direct Primary Channel
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#FAF8F5]">
              Let's talk about building real-world AI systems.
            </h3>
            <p className="text-sm sm:text-base text-[#D5CFBF] leading-relaxed font-sans">
              Whether you are recruiting for an AI/ML engineering internship, discussing dual-branch computer vision research, or exploring agentic systems, feel free to reach out directly via email.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D9381E] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#B82810] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email Directly</span>
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(PERSONAL_INFO.email, "email")}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#FAF8F5]/30 bg-transparent text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#FAF8F5]/10 transition-colors"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedEmail ? "Email Copied!" : "Copy Email"}</span>
              </button>
            </div>
          </div>

          {/* Academic Inquiries Card */}
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-3 font-mono text-xs">
            <span className="text-[#8C827A] uppercase tracking-wider block font-semibold">
              Academic & Institutional Correspondence
            </span>
            <p className="font-serif text-base text-[#141413]">
              Chennai Institute of Technology (CIT)
            </p>
            <p className="text-[#57534E]">
              Department of Computer Science & Engineering (AI & ML)
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.academicEmail}`}
                className="inline-flex items-center gap-1.5 text-[#D9381E] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.academicEmail}</span>
              </a>
            </div>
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
                <span className="text-[#8C827A]">Phone:</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                    className="text-[#141413] hover:text-[#D9381E] font-medium"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                  <button
                    onClick={() => copyToClipboard(PERSONAL_INFO.phone, "phone")}
                    className="p-1 text-[#8C827A] hover:text-[#141413]"
                    title="Copy Phone Number"
                  >
                    {copiedPhone ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-[#8C827A]">Current Status:</span>
                <span className="text-[#D9381E] font-semibold bg-[#FDF2EE] px-2 py-0.5 border border-[#F6C1B6]">
                  Open to Opportunities
                </span>
              </div>
            </div>
          </div>

          {/* External Verified Profiles */}
          <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 space-y-3 font-mono text-xs">
            <span className="text-[#8C827A] uppercase tracking-wider block mb-2 font-semibold">
              Verified Profiles & Records
            </span>

            <div className="space-y-2">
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
                  <span className="text-[#141413] font-medium">Medium Essays</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C827A]" />
              </a>

              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[#141413] bg-[#141413] text-[#FAF8F5] hover:bg-[#D9381E] hover:border-[#D9381E] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span className="font-medium">Download Official Resume</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
