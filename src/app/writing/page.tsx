import React from "react";
import { Metadata } from "next";
import { ArrowUpRight, BookOpen, Clock, Tag } from "lucide-react";
import { WRITING, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { TechnologyTag } from "@/components/TechnologyTag";

export const metadata: Metadata = {
  title: "Writing & Publications — Mithran A.",
  description: "Technical essays and engineering postmortems on computational dermatology, deterministic AML engines, and streaming RAG by Mithran A.",
};

export default function WritingPage() {
  return (
    <div className="space-y-16 max-w-5xl mx-auto">
      <SectionHeading
        index="04"
        category="Technical Publications"
        title="Engineering Essays & Postmortems"
        subtitle="In-depth postmortems and architectural analyses exploring the practical realities of deep learning benchmarks, deterministic finance systems, and streaming retrieval."
      />

      {/* Medium Profile Direct Callout */}
      <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D9381E] block mb-1 font-semibold">
            Primary Publishing Channel
          </span>
          <h3 className="font-serif text-2xl font-normal text-[#141413]">
            Follow on Medium
          </h3>
          <p className="text-sm text-[#57534E] mt-1 font-sans">
            Read comprehensive technical articles, benchmarks, and deep-dive code breakdowns.
          </p>
        </div>

        <a
          href={PERSONAL_INFO.medium}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#D9381E] transition-colors shrink-0"
        >
          <span>Visit Medium Profile</span>
          <ArrowUpRight className="w-4 h-4 opacity-75" />
        </a>
      </div>

      {/* Articles Stream */}
      <div className="space-y-12">
        {WRITING.map((article, idx) => (
          <article
            key={article.slug}
            className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-10 space-y-6 transition-all hover:border-[#141413]"
          >
            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0EBE0] pb-4 font-mono text-xs text-[#8C827A]">
              <div className="flex items-center gap-2">
                <span className="text-[#D9381E] font-semibold">ARTICLE #{idx + 1}</span>
                <span>•</span>
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.publication}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Title & Summary */}
            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] tracking-tight leading-snug">
                {article.title}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {article.summary}
              </p>
            </div>

            {/* Article Preview Excerpts */}
            {article.articleContent && article.articleContent.length > 0 && (
              <div className="p-5 bg-[#FAF8F5] border-l-2 border-[#D9381E] border-y border-r border-[#EFEBE3] space-y-3 font-serif text-sm sm:text-base text-[#292524] italic leading-relaxed">
                {article.articleContent.map((p, pIdx) => (
                  <p key={pIdx}>"{p}"</p>
                ))}
              </div>
            )}

            {/* Tags and Link */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EBE0]">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <TechnologyTag key={tag} name={tag} variant="default" />
                ))}
              </div>

              <a
                href={article.url || PERSONAL_INFO.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#D9381E] hover:underline font-semibold"
              >
                <span>Read Full Article on Medium</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
