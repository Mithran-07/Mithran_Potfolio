import type { Metadata } from "next";
import { PERSONAL_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Engineering Archive — ${PERSONAL_INFO.name}`,
  description: `Full project catalog and technical case studies by ${PERSONAL_INFO.name} across agentic AI, AI security, multimodal systems, computer vision, and full-stack software engineering.`,
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
