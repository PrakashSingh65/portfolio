import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProjectsData } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Browse the complete portfolio of web applications, AI systems, and engineering projects built by Prakash Singh.",
};

export const revalidate = 60;

export default async function AllProjectsPage() {
  const projects = await getProjectsData();

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#090909]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <SectionHeader
          index="04"
          eyebrow="Complete Archive"
          title="All Projects."
          subtitle="Full collection of shipped web applications, backend systems, and AI experiments."
        />

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-[#292929] bg-[#111111] p-12 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#878787]">
              No projects found in the database yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project._id || idx}
                _id={project._id}
                projectName={project.projectName}
                projectSubDesc={project.projectSubDesc}
                projectDesc={project.projectDesc}
                projectImage={project.projectImage}
                projectTechStack={project.projectTechStack}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
