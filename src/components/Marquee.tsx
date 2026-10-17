"use client";

import React from "react";

interface MarqueeProps {
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = [
  "APPLIED AI & MACHINE LEARNING",
  "COMPUTATIONAL DERMATOLOGY",
  "LANGGRAPH MULTI-AGENT SYSTEMS",
  "DETERMINISTIC AML ENGINES",
  "PATHWAY STREAMING RAG",
  "COMPUTER VISION & MEDIAPIPE",
  "HEALTHCARE IOT TELEMETRY",
  "ZERO-KNOWLEDGE SYSTEMS"
];

export const Marquee: React.FC<MarqueeProps> = ({
  items = DEFAULT_ITEMS,
  className = "",
}) => {
  return (
    <div
      className={`w-full overflow-hidden border-y border-[#E7E2D8] bg-[#F7F4EC]/60 py-3 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee space-x-8 whitespace-nowrap font-mono text-xs tracking-widest text-[#57534E]">
        {[...items, ...items, ...items].map((item, idx) => (
          <span key={idx} className="flex items-center gap-8">
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9381E]/60 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
};
