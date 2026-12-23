import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { getGitHubActivity } from "@/lib/github";
import { SITE } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubMark } from "@/components/BrandIcons";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/EditorialMotion";

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-[#1a1a1a]",
  1: "bg-[#2e2c4a]",
  2: "bg-[#433f7d]",
  3: "bg-[#6366f1]",
  4: "bg-[#a5b4fc]",
};

export default async function GithubActivitySection() {
  const activity = await getGitHubActivity();

  return (
    <section
      id="activity"
      aria-label="GitHub and Open Source Activity"
      className="relative w-full py-24 md:py-32 bg-[#090909] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          eyebrow="Open Source"
          title="GitHub activity."
          subtitle={
            activity
              ? `Live contribution data synced from @${activity.username}.`
              : "Explore source code, experiments, and ongoing engineering builds on GitHub."
          }
          rightSlot={
            <a
              href={activity?.profileUrl || SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 h-11 px-5 rounded-full border border-[#292929] bg-[#090909] text-xs font-mono uppercase tracking-[0.16em] text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
            >
              <GitHubMark className="w-3.5 h-3.5" />
              <span>@{activity?.username || SITE.socials.githubHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          }
        />

        {activity ? (
          <div className="space-y-8">
            {/* Contribution Heatmap */}
            <Reveal y={20}>
              <div className="rounded-2xl border border-[#292929] bg-[#090909] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#878787] mb-1">
                      Contributions (Past 12 Months)
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F2F0EB]">
                      {activity.totalContributions.toLocaleString()}{" "}
                      <span className="text-base font-normal text-[#999999]">
                        contributions
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#878787]">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((lvl) => (
                      <span
                        key={lvl}
                        className={`h-3 w-3 rounded-[3px] ${LEVEL_COLORS[lvl]}`}
                        aria-hidden="true"
                      />
                    ))}
                    <span>More</span>
                  </div>
                </div>

                <div
                  className="overflow-x-auto pb-2 scrollbar-hide"
                  role="img"
                  aria-label={`${activity.totalContributions} GitHub contributions in the past 12 months`}
                >
                  <div className="inline-flex gap-[3px] min-w-max">
                    {activity.weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {week.map((day) => (
                          <span
                            key={day.date}
                            title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                            className={`h-[11px] w-[11px] rounded-[2px] ${LEVEL_COLORS[day.level]} transition-colors`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Selected Public Repositories */}
            {activity.repositories.length > 0 && (
              <StaggerGroup
                stagger={0.07}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {activity.repositories.map((repo) => (
                  <StaggerItem key={repo.name} className="h-full">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group h-full flex flex-col justify-between rounded-2xl border border-[#292929] bg-[#171717] p-6 transition-all duration-300 hover:border-[#3f3f3f] hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F2F0EB] truncate">
                            {repo.name}
                          </h3>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#666666] group-hover:text-[#818CF8] shrink-0 transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-sm text-[#999999] leading-relaxed line-clamp-2 mb-5">
                          {repo.description || "Public repository on GitHub."}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#242424] font-mono text-[11px] text-[#999999]">
                        <span className="truncate">
                          {repo.language || "Code"}
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3 h-3" aria-hidden="true" />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="w-3 h-3" aria-hidden="true" />
                            {repo.forks}
                          </span>
                        </div>
                      </div>
                    </a>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-2xl border border-[#292929] bg-[#171717] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                  <GitHubMark className="w-3.5 h-3.5" />
                  <span>github.com/{SITE.socials.githubHandle}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F0EB]">
                  Browse repositories &amp; commit history directly on GitHub.
                </h3>
                <p className="text-sm text-[#999999]">
                  Live contribution metrics appear automatically when connected to GitHub&apos;s GraphQL API.
                </p>
              </div>
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold hover:bg-white transition-colors shrink-0"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
