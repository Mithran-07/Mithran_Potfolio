"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";

const VALID_WORK_PATHS = new Set(PROJECTS.map((project) => `/work/${project.slug}`));

const NAV_LINKS = [
  { href: "/work", label: "Work", index: "01" },
  { href: "/about", label: "About", index: "02" },
  { href: "/credentials", label: "Credentials", index: "03" },
  { href: "/writing", label: "Writing", index: "04" },
  { href: "/contact", label: "Contact", index: "05" },
];

function isNavLinkActive(pathname: string, href: string): boolean {
  if (pathname === href) return true;
  if (href === "/work") {
    return VALID_WORK_PATHS.has(pathname.replace(/\/+$/, ""));
  }
  return false;
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E7E2D8] bg-[#FAF8F5]/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-3">
        {/* Wordmark */}
        <Link
          href="/"
          className="group shrink-0 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
        >
          <span className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-[#141413] group-hover:text-[#D9381E] transition-colors">
            {PERSONAL_INFO.wordmark}
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase text-[#8C827A] -mt-1">
            AI/ML · GenAI · Agentic AI
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <nav aria-label="Primary navigation" className="flex items-center space-x-3 lg:space-x-6 text-sm font-medium">
            {NAV_LINKS.map((link) => {
              const isActive = isNavLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-sm font-sans whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] ${
                    isActive
                      ? "text-[#141413] font-semibold"
                      : "text-[#57534E] hover:text-[#141413]"
                  }`}
                >
                  <span className="hidden lg:inline font-mono text-[10px] text-[#8C827A] mr-1.5 opacity-80">
                    {link.index}
                  </span>
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D9381E]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#141413] bg-transparent text-[#141413] font-mono text-[11px] uppercase tracking-wider whitespace-nowrap hover:bg-[#141413] hover:text-[#FAF8F5] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <span>View Résumé</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#141413] hover:text-[#D9381E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E7E2D8] bg-[#FAF8F5] px-6 py-6 transition-all">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => {
              const isActive = isNavLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-2 text-base font-sans border-b border-[#F0EBE0] ${
                    isActive ? "text-[#D9381E] font-medium" : "text-[#141413]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#8C827A]">{link.index}</span>
                </Link>
              );
            })}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-between px-4 py-3 border border-[#141413] bg-[#FFFFFF] text-[#141413] font-mono text-xs uppercase tracking-wider hover:bg-[#141413] hover:text-[#FAF8F5] transition-colors"
            >
              <span>View Résumé</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
