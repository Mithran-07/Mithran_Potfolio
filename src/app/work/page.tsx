"use client";

import React, { useState, useMemo } from "react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Search } from "lucide-react";

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Collect distinct categories that actually exist
  const categories = useMemo(() => {
    const cats = new Set<string>();
    PROJECTS.forEach((p) => cats.add(p.category));
    return ["All", ...Array.from(cats)];
  }, []);

  // Filter projects by category and query
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.stack.some((tech) =>
          tech.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-12">
      <SectionHeading
        as="h1"
        index="01"
        category="Project Index & Case Studies"
        title="Engineering Archive"
        subtitle="A documented catalog of implemented AI systems, research benchmarks, active in-progress builds, and software prototypes across agentic AI, multimodal systems, security, and full-stack engineering."
      />

      {/* Filter and Search Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E7E2D8] pb-6">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-mono tracking-tight transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] ${
                  isSelected
                    ? "bg-[#141413] text-[#FAF8F5] border border-[#141413] font-medium"
                    : "bg-[#FFFFFF] text-[#57534E] border border-[#E7E2D8] hover:border-[#141413] hover:text-[#141413]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-[10px] ${
                    isSelected ? "text-[#D9381E]" : "text-[#8C827A]"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            aria-label="Search projects by stack, title, or topic"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stack, title, or topic..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#FFFFFF] border border-[#E7E2D8] text-xs font-mono text-[#141413] placeholder-[#8C827A] focus:outline-none focus:border-[#141413] focus-visible:ring-2 focus-visible:ring-[#D9381E] transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-[#8C827A] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
        </div>
      </div>

      {/* Filter Result Status */}
      <div className="flex items-center justify-between font-mono text-xs text-[#8C827A]">
        <span>
          Showing {filteredProjects.length} of {PROJECTS.length} documented projects
        </span>
        {selectedCategory !== "All" && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="text-[#D9381E] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="p-16 border border-dashed border-[#E7E2D8] bg-[#FFFFFF] text-center space-y-3">
          <p className="font-serif text-2xl text-[#141413]">
            No projects match this selection.
          </p>
          <p className="font-mono text-xs text-[#8C827A]">
            Try adjusting your query or resetting the category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 bg-[#141413] text-[#FAF8F5] text-xs font-mono uppercase tracking-wider hover:bg-[#D9381E] transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
