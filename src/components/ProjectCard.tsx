import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink as ExternalIcon, PlayCircle } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { Project } from "@/data/portfolio";
import { TechnologyTag } from "./TechnologyTag";


interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const isInProgress = project.status === "IN PROGRESS";
  const isHighlighted =
    project.status.includes("Deployed") ||
    project.status.includes("Implemented") ||
    project.status.includes("Research Benchmark") ||
    project.status.includes("Research Prototype") ||
    project.status.includes("Completed");

  return (
    <article className="group relative flex flex-col justify-between border border-[#E7E2D8] bg-[#FFFFFF] p-6 sm:p-8 transition-all hover:border-[#141413] hover:shadow-[0_4px_24px_rgba(20,20,19,0.06)]">
      <div>
        {/* Header Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EBE0] pb-4 mb-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#8C827A]">
              {project.category}
            </span>
            <span className="text-[#D5CFBF]">•</span>
            <span className="font-mono text-xs text-[#8C827A]">{project.period}</span>
          </div>
          <span
            className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono tracking-tight ${
              isInProgress
                ? "bg-[#141413] text-[#FAF8F5] border border-[#141413] font-semibold uppercase tracking-wider"
                : isHighlighted
                  ? "bg-[#FDF2EE] text-[#D9381E] border border-[#F6C1B6] font-medium"
                  : "bg-[#F3EFE6] text-[#57534E] border border-[#E7E2D8]"
            }`}
          >
            {(project.status.includes("Deployed") || isInProgress) && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9381E] inline-block mr-1.5 animate-pulse" />
            )}
            {project.status}
          </span>
        </div>

        {/* Project Title & Subtitle */}
        <div className="mb-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] tracking-tight group-hover:text-[#D9381E] transition-colors">
            <Link
              href={`/work/${project.slug}`}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-[#57534E] leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        {/* Verified Metrics Grid */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="my-6 grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#FAF8F5] p-3 border border-[#EFEBE3]">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8C827A]">
                  {m.label}
                </span>
                <span className="font-serif text-lg font-medium text-[#141413] tracking-tight">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-1.5 my-5">
          {project.stack.slice(0, 6).map((tech) => (
            <TechnologyTag key={tech} name={tech} variant="default" />
          ))}
          {project.stack.length > 6 && (
            <span className="font-mono text-xs text-[#8C827A] self-center ml-1">
              +{project.stack.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-4 border-t border-[#F0EBE0] flex items-center justify-between">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#141413] group-hover:text-[#D9381E] transition-colors"
        >
          <span>Read Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <div className="flex items-center gap-3">
          {project.videoDemos && project.videoDemos.length > 0 && (
            <a
              href={project.videoDemos[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#57534E] hover:text-[#D9381E] transition-colors font-medium"
              title={project.videoDemos[0].label}
            >
              <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demo Video</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#D9381E] hover:underline font-medium"
              title="View Live Project"
            >
              <ExternalIcon className="w-3.5 h-3.5" />
              <span>View Live Project</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#57534E] hover:text-[#141413] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
              title="Inspect GitHub Repository"
              aria-label={`Inspect ${project.title} GitHub repository`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}

        </div>
      </div>
    </article>
  );
};
