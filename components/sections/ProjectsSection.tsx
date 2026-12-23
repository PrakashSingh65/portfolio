import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjectsData } from "@/lib/data";
import { SITE } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/EditorialMotion";

export default async function ProjectsSection() {
  const projects = await getProjectsData();
  const spotlight = projects[0];
  const rest = projects.slice(1, 5);

  return (
    <section
      id="projects"
      aria-label="Selected Work"
      className="relative w-full py-24 md:py-32 bg-[#090909] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Projects"
          title="SELECTED WORK"
          subtitle="Engineering projects built to solve real problems."
          rightSlot={
            <Link
              href="/projects/all-projects"
              className="group inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#292929] bg-[#090909] text-xs font-mono uppercase tracking-[0.16em] text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
            >
              <span>All Projects</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          }
        />

        {projects.length === 0 ? (
          <Reveal>
            <div className="rounded-2xl border border-[#292929] bg-[#171717] p-10 md:p-14 text-center space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                Archive syncing
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#F2F0EB]">
                Projects are currently loading from the portfolio database.
              </h3>
              <p className="text-sm text-[#999999] max-w-md mx-auto">
                In the meantime, you can explore public repositories directly on GitHub.
              </p>
              <div className="pt-2">
                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold hover:bg-white transition-colors"
                >
                  Visit GitHub
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="space-y-6 md:space-y-8">
            {/* Lead Spotlight Project */}
            {spotlight && (
              <Reveal y={26} duration={0.75}>
                <ProjectCard
                  _id={spotlight._id}
                  projectName={spotlight.projectName}
                  projectDesc={spotlight.projectDesc}
                  projectSubDesc={spotlight.projectSubDesc}
                  projectImage={spotlight.projectImage}
                  projectTechStack={spotlight.projectTechStack}
                  githubLink={spotlight.githubLink}
                  liveLink={spotlight.liveLink}
                  index={0}
                  featured
                  layout="spotlight"
                />
              </Reveal>
            )}

            {/* Supporting Grid */}
            {rest.length > 0 && (
              <StaggerGroup
                stagger={0.09}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                {rest.map((project, idx) => (
                  <StaggerItem key={project._id || idx} className="h-full">
                    <ProjectCard
                      _id={project._id}
                      projectName={project.projectName}
                      projectDesc={project.projectDesc}
                      projectSubDesc={project.projectSubDesc}
                      projectImage={project.projectImage}
                      projectTechStack={project.projectTechStack}
                      githubLink={project.githubLink}
                      liveLink={project.liveLink}
                      index={idx + 1}
                      featured={idx < 2}
                    />
                  </StaggerItem>
                ))}
              </StaggerGroup>
            )}

            {projects.length > 5 && (
              <div className="pt-6 flex justify-center">
                <Link
                  href="/projects/all-projects"
                  className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-[#292929] bg-[#090909] text-sm font-medium text-[#F2F0EB] hover:border-[#818CF8]/60 hover:bg-[#171717] transition-all"
                >
                  <span>View all {projects.length} projects</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
