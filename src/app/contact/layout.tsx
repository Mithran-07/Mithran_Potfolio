import type { Metadata } from "next";
import { PERSONAL_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Professional Contact — ${PERSONAL_INFO.name}`,
  description: `Direct contact details and verified public profiles of ${PERSONAL_INFO.name} for Applied AI, Agentic AI, and Generative AI engineering internships and startup opportunities.`,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
