import ProjectsSection from "@/components/sections/ProjectsSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack and AI engineering projects built by Prakash Singh.",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  return (
    <div className="pt-16">
      <ProjectsSection />
    </div>
  );
}
