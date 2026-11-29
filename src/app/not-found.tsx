import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Page Not Found — ${PERSONAL_INFO.name}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="py-24 max-w-2xl mx-auto text-center space-y-8">
      <div className="font-mono text-xs uppercase tracking-widest text-[#D9381E] font-semibold">
        [ Error 404 // Page Unreachable ]
      </div>

      <h1 className="text-5xl sm:text-7xl font-serif font-normal text-[#141413] tracking-tight">
        Page Not Found
      </h1>

      <p className="text-base text-[#57534E] leading-relaxed max-w-md mx-auto font-sans">
        The requested URL could not be resolved in the portfolio registry. Please return to the primary index or browse the project archive.
      </p>

      <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#141413] text-[#FAF8F5] uppercase tracking-wider hover:bg-[#D9381E] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 px-6 py-3 border border-[#E7E2D8] bg-[#FFFFFF] text-[#141413] uppercase tracking-wider hover:border-[#141413] transition-colors"
        >
          <span>Browse Work</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
