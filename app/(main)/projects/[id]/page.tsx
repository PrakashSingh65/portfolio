import React from "react";
import mongoose from "mongoose";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ConnectDB } from "@/lib/db";
import Project, { IProject } from "@/models/project.model";
import { MarkdownRender } from "@/components/MarkdownRender";
import { GitHubMark } from "@/components/BrandIcons";
import { formatExternalUrl } from "@/lib/utils";
import { optimizeCloudinaryUrl, SITE } from "@/lib/site";
import type { Metadata } from "next";

export const revalidate = 60;

async function fetchProject(id: string): Promise<IProject | null> {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return null;
    }
    await ConnectDB();
    const project = await Project.findById(id).lean<IProject>();
    if (!project) return null;

    return {
      ...project,
      _id: project._id?.toString(),
    };
  } catch (error) {
    console.error("Error fetching project:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await fetchProject(id);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.projectName,
    description:
      project.projectDesc?.slice(0, 160) || `Details for ${project.projectName}`,
    openGraph: {
      title: `${project.projectName} | ${SITE.name}`,
      description:
        project.projectDesc?.slice(0, 160) || `Details for ${project.projectName}`,
      images: project.projectImage ? [{ url: project.projectImage }] : [],
    },
  };
}

export default async function ProjectPageById({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await fetchProject(id);

  if (!project) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center bg-[#090909] px-5">
        <div className="text-center space-y-6 max-w-md">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#818CF8]">
            404
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-[#F2F0EB]">
            Project not found.
          </h1>
          <p className="text-sm text-[#999999]">
            The project you requested does not exist or may have been removed.
          </p>
          <Link
            href="/projects/all-projects"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#292929] bg-[#111111] text-sm font-medium text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  const formattedLiveLink = formatExternalUrl(project.liveLink);
  const formattedGithubLink = formatExternalUrl(project.githubLink);
  const imageUrl = project.projectImage
    ? optimizeCloudinaryUrl(project.projectImage, 1400)
    : "";

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#090909]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Back Link */}
        <Link
          href="/projects/all-projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Projects</span>
        </Link>

        {/* Title & Actions */}
        <header className="space-y-6 pb-8 border-b border-[#292929]">
          {project.projectSubDesc && (
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#818CF8]">
              {project.projectSubDesc}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-[#F2F0EB]">
            {project.projectName}
          </h1>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {formattedLiveLink && (
              <a
                href={formattedLiveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold hover:bg-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {formattedGithubLink && (
              <a
                href={formattedGithubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#292929] bg-[#111111] text-[#F2F0EB] text-sm font-medium hover:border-[#818CF8]/60 transition-colors"
              >
                <GitHubMark className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </header>

        {/* Cover Image */}
        {imageUrl && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#292929] bg-[#111111]">
            <Image
              src={imageUrl}
              alt={`Cover screenshot of ${project.projectName}`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              priority
              unoptimized={imageUrl.startsWith("http")}
            />
          </div>
        )}

        {/* Tech Stack */}
        {project.projectTechStack && project.projectTechStack.length > 0 && (
          <div className="rounded-2xl border border-[#292929] bg-[#111111] p-6 sm:p-8">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#878787] mb-4">
              Built With
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.projectTechStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg border border-[#292929] bg-[#171717] font-mono text-xs text-[#F2F0EB]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Markdown Writeup */}
        {project.projectDesc && (
          <article className="editorial-prose pt-2 max-w-none">
            <MarkdownRender content={project.projectDesc} />
          </article>
        )}
      </div>
    </div>
  );
}
