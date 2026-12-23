import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, GraduationCap, Layers } from "lucide-react";
import { getIntroData, getProjectsData, getSkillsData } from "@/lib/data";
import { SITE, FALLBACK_SKILLS_BY_CATEGORY } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume & Journey",
  description:
    "Verified education, engineering project milestones, and technical capabilities of Prakash Singh.",
};

export const revalidate = 60;

function formatMonthYear(dateValue?: Date | string): string | null {
  if (!dateValue) return null;
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default async function ResumePage() {
  const [intro, projects, skills] = await Promise.all([
    getIntroData(),
    getProjectsData(),
    getSkillsData(),
  ]);

  const resumeUrl = intro?.file && intro.file !== "#" ? intro.file : "";

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#090909]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <SectionHeader
          index="CV"
          eyebrow="Curriculum Vitae"
          title={SITE.name}
          subtitle={`${SITE.role} — ${SITE.location}`}
          rightSlot={
            resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold hover:bg-white transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#292929] bg-[#111111] font-mono text-[11px] uppercase tracking-[0.16em] text-[#878787]">
                PDF unavailable
              </span>
            )
          }
        />

        <div className="space-y-16">
          {/* Education */}
          <section aria-label="Education">
            <h2 className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#818CF8] mb-6">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              Education
            </h2>
            <div className="space-y-4">
              {SITE.educationHistory.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-[#292929] bg-[#111111] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F0EB]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#878787]">
                      {edu.status}
                    </span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D8D5CF] mb-2.5">
                    {edu.institution}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#999999] leading-relaxed">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Project Development Milestones */}
          <section aria-label="Engineering Milestones">
            <h2 className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#818CF8] mb-6">
              <Layers className="w-4 h-4" aria-hidden="true" />
              Engineering Project Milestones
            </h2>
            {projects.length === 0 ? (
              <div className="rounded-2xl border border-[#292929] bg-[#111111] p-8 text-sm text-[#999999]">
                Project records are currently syncing from the database. Browse repositories on{" "}
                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F2F0EB] underline underline-offset-4 hover:text-[#818CF8]"
                >
                  GitHub
                </a>
                .
              </div>
            ) : (
              <div className="divide-y divide-[#292929] border-y border-[#292929]">
                {projects.map((project) => (
                  <div
                    key={project._id || project.projectName}
                    className="py-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-xl font-semibold text-[#F2F0EB]">
                          {project.projectName}
                        </h3>
                        {formatMonthYear(project.createdAt) && (
                          <span className="font-mono text-[11px] text-[#878787]">
                            {formatMonthYear(project.createdAt)}
                          </span>
                        )}
                      </div>
                      {project.projectSubDesc && (
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#818CF8]">
                          {project.projectSubDesc}
                        </p>
                      )}
                      {project.projectTechStack?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.projectTechStack.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-md border border-[#292929] bg-[#111111] font-mono text-[10px] text-[#CFCBC4]"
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
                        <span>View</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Technical Stack Summary */}
          <section aria-label="Technical Skills Summary">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#818CF8] mb-6">
              Technical Skills
            </h2>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill._id || skill.skillName}
                    className="px-3 py-1.5 rounded-lg border border-[#292929] bg-[#111111] font-mono text-xs text-[#F2F0EB]"
                  >
                    {skill.skillName}
                  </span>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {FALLBACK_SKILLS_BY_CATEGORY.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-[#292929] bg-[#111111] p-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#878787] mb-3">
                      {group.category}
                    </p>
                    <p className="text-sm text-[#F2F0EB] leading-relaxed">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
