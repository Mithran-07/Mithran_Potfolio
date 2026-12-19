import React from "react";

interface Step {
  step: string;
  title: string;
  description: string;
}

interface ArchitectureDiagramProps {
  steps: Step[];
  summary?: string;
  title?: string;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.9em] bg-[#EAE4D9]/60 text-[#141413] px-1 py-0.5 border border-[#E7E2D8] break-words"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  steps,
  summary,
  title = "Verified System Architecture",
}) => {
  return (
    <div className="border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 my-8">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#F0EBE0] pb-4 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D9381E] block mb-1 font-semibold">
            Technical Architecture
          </span>
          <h4 className="font-serif text-2xl font-normal text-[#141413]">
            {title}
          </h4>
        </div>
        {summary && (
          <p className="mt-2 sm:mt-0 max-w-md text-xs sm:text-sm text-[#57534E] font-sans">
            {renderInlineCode(summary)}
          </p>
        )}
      </div>

      {/* Steps Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((s, idx) => (
          <div
            key={idx}
            className="relative flex flex-col justify-between border border-[#EFEBE3] bg-[#FAF8F5] p-5 transition-colors hover:border-[#141413]"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-[#D9381E] bg-[#FDF2EE] px-2 py-0.5 border border-[#F6C1B6]">
                  STAGE {s.step}
                </span>
                <span className="font-mono text-[10px] text-[#8C827A]">
                  Step {idx + 1} of {steps.length}
                </span>
              </div>
              <h5 className="font-serif text-lg font-medium text-[#141413] mb-2">
                {renderInlineCode(s.title)}
              </h5>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                {renderInlineCode(s.description)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
