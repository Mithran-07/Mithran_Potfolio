import React from "react";

interface TechnologyTagProps {
  name: string;
  variant?: "default" | "vermilion" | "outline" | "metric";
  className?: string;
}

export const TechnologyTag: React.FC<TechnologyTagProps> = ({
  name,
  variant = "default",
  className = "",
}) => {
  const baseStyles = "inline-flex items-center px-2.5 py-1 text-xs font-mono tracking-tight transition-colors";
  
  const variants = {
    default: "bg-[#F3EFE6] text-[#292524] border border-[#E7E2D8] hover:border-[#D5CFBF]",
    vermilion: "bg-[#FDF2EE] text-[#D9381E] border border-[#F6C1B6] font-medium",
    outline: "bg-transparent text-[#57534E] border border-[#E7E2D8] hover:text-[#141413] hover:border-[#141413]",
    metric: "bg-[#141413] text-[#FAF8F5] border border-[#141413] font-medium",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {name}
    </span>
  );
};
