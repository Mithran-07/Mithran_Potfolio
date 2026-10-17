import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[#E7E2D8] bg-[#FAF8F5] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-14 border-b border-[#E7E2D8]">
          {/* Identity & Institution */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <span className="font-serif text-2xl font-normal text-[#141413] block">
                {PERSONAL_INFO.wordmark}
              </span>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed max-w-sm">
                Applied AI & Machine Learning engineer entering 7th semester at Chennai Institute of Technology. Dedicated to deterministic system engineering and explainable deep learning.
              </p>
            </div>
            <div className="font-mono text-xs text-[#8C827A] space-y-1">
              <p>Chennai Institute of Technology (CIT), Chennai, TN</p>
              <p>B.E. AI & ML • 2024 — 2028 • CGPA: 7.5 / 10</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="uppercase tracking-widest text-[#8C827A] block mb-2 font-semibold">
              Index
            </span>
            <ul className="space-y-2">
              <li>
                <Link href="/work" className="text-[#57534E] hover:text-[#D9381E] transition-colors">
                  [01] Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#57534E] hover:text-[#D9381E] transition-colors">
                  [02] Academic Journey & Philosophy
                </Link>
              </li>
              <li>
                <Link href="/credentials" className="text-[#57534E] hover:text-[#D9381E] transition-colors">
                  [03] Internships & Certifications
                </Link>
              </li>
              <li>
                <Link href="/writing" className="text-[#57534E] hover:text-[#D9381E] transition-colors">
                  [04] Publications & Essays
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#57534E] hover:text-[#D9381E] transition-colors">
                  [05] Professional Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* External Networks */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <span className="uppercase tracking-widest text-[#8C827A] block mb-2 font-semibold">
              Networks & Evidence
            </span>
            <ul className="space-y-2">
              <li>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#D9381E] transition-colors"
                >
                  <span>GitHub (@Mithran-07)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#D9381E] transition-colors"
                >
                  <span>LinkedIn (Mithran A.)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#D9381E] transition-colors"
                >
                  <span>Medium (@mithrantheking2007)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#141413] font-medium hover:text-[#D9381E] transition-colors"
                >
                  <span>Verified Resume (PDF)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-80" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[#D9381E] hover:underline transition-all"
                >
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon & Metadata */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#8C827A]">
          <div>
            <span>© 2026 Mithran A. All verified rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">

            <span>Typeset in Newsreader & Plus Jakarta Sans</span>
            <span>•</span>
            <span>Next.js App Router</span>
            <span>•</span>
            <span className="text-[#141413]">Production Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
