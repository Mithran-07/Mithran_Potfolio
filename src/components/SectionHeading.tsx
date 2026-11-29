import React from "react";

interface SectionHeadingProps {
  index?: string;
  category?: string;
  title: string;
  subtitle?: string;
  className?: string;
  as?: "h1" | "h2";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  category,
  title,
  subtitle,
  className = "",
  as = "h2",
}) => {
  const HeadingTag = as;
  return (
    <div className={`mb-12 md:mb-16 border-b border-[#E7E2D8] pb-6 ${className}`}>
      <div className="flex items-center gap-3 font-mono text-xs tracking-wider uppercase text-[#8C827A] mb-3">
        {index && <span className="text-[#D9381E] font-semibold">[{index}]</span>}
        {category && <span>{category}</span>}
      </div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#141413] tracking-tight leading-tight">
          {title}
        </HeadingTag>
        {subtitle && (
          <p className="max-w-xl text-sm md:text-base text-[#57534E] leading-relaxed font-sans">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
