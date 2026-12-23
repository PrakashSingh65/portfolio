import Link from "next/link";
import { ArrowUpRight, GraduationCap, Layers } from "lucide-react";
import { getProjectsData } from "@/lib/data";
import { SITE } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/EditorialMotion";

function formatMonthYear(dateValue?: Date | string): string | null {
  if (!dateValue) return null;
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function summarize(text?: string, maxLen = 180): string {
  if (!text) return "";
  const cleaned = text
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_`>~-]{1,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen).trimEnd()}…`;
}

function isExcludedMilestone(projectName?: string): boolean {
  if (!projectName) return false;
  return projectName.toLowerCase().replace(/\s+/g, "").includes("lelobhai");
}

export default async function ExperienceSection() {
  const projects = await getProjectsData();
  const milestones = projects
    .filter((project) => !isExcludedMilestone(project.projectName))
    .slice(0, 3);

  return (
    <section
      id="experience"
      aria-label="Experience and Development Journey"
      className="relative w-full py-24 md:py-32 bg-[#111111] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Experience & Journey"
          title="Education & build milestones."
          subtitle="Verified academic foundation and hands-on engineering milestones drawn directly from shipped portfolio projects."
          rightSlot={
            <Link
              href="/resume"
              className="group inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#292929] bg-[#111111] text-xs font-mono uppercase tracking-[0.16em] text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
            >
              <span>Full Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[#292929]">
          <StaggerGroup stagger={0.09} className="space-y-10 md:space-y-12">
            {/* Verified Education Entries (MCA & BCA) */}
            {SITE.educationHistory.map((edu, index) => (
              <StaggerItem key={edu.degree}>
                <article className="relative group">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[calc(1.5rem+5px)] sm:-left-[calc(2.5rem+5px)] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-[#090909] ${
                      index === 0 ? "bg-[#818CF8]" : "bg-[#6366F1]/75"
                    }`}
                  />
                  <div className="rounded-2xl border border-[#292929] bg-[#111111] p-6 sm:p-8 transition-colors hover:border-[#3d3d3d]">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                        <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                        Education
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#878787]">
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F2F0EB] mb-1.5">
                      {edu.degree}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D8D5CF] mb-3">
                      {edu.institution}
                    </p>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#999999] max-w-2xl">
                      {edu.focus}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}

            {/* Real Project Development Milestones from MongoDB (excluding LeloBhai) */}
            {milestones.map((project) => {
              const dateLabel = formatMonthYear(project.createdAt);
              return (
                <StaggerItem key={project._id || project.projectName}>
                  <article className="relative group">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[calc(1.5rem+4.5px)] sm:-left-[calc(2.5rem+4.5px)] top-2 h-2 w-2 rounded-full bg-[#444444] group-hover:bg-[#F2F0EB] ring-4 ring-[#090909] transition-colors"
                    />
                    <div className="rounded-2xl border border-[#292929] bg-[#111111]/70 p-6 sm:p-8 transition-colors hover:bg-[#171717] hover:border-[#3d3d3d]">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
                          <Layers className="w-3.5 h-3.5 text-[#818CF8]" aria-hidden="true" />
                          {project.projectSubDesc || "Engineering Build"}
                        </span>
                        {dateLabel && (
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#878787]">
                            {dateLabel}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-2.5 max-w-2xl">
                          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F2F0EB]">
                            {project.projectName}
                          </h3>
                          <p className="text-sm sm:text-[15px] leading-relaxed text-[#999999]">
                            {summarize(project.projectDesc)}
                          </p>
                          {project.projectTechStack &&
                            project.projectTechStack.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-2">
                                {project.projectTechStack.slice(0, 5).map((t) => (
                                  <span
                                    key={t}
                                    className="px-2.5 py-0.5 rounded-md border border-[#292929] bg-[#090909] font-mono text-[10px] text-[#CFCBC4]"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}
                        </div>

                        {project._id && (
                          <Link
                            href={`/projects/${project._id}`}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F0EB] hover:text-[#818CF8] transition-colors shrink-0 min-h-[44px]"
                          >
                            <span>Read</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
