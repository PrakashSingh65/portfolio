import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubMark } from "@/components/BrandIcons";
import { formatExternalUrl } from "@/lib/utils";
import { optimizeCloudinaryUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  _id?: string;
  projectName: string;
  projectDesc: string;
  projectSubDesc?: string;
  projectImage?: string;
  projectTechStack?: string[];
  githubLink?: string;
  liveLink?: string;
  index?: number;
  featured?: boolean;
  layout?: "grid" | "spotlight";
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_`>~-]{1,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function ProjectCard({
  _id,
  projectName,
  projectDesc,
  projectSubDesc,
  projectImage,
  projectTechStack = [],
  githubLink,
  liveLink,
  index,
  featured = false,
  layout = "grid",
}: ProjectCardProps) {
  const formattedLiveLink = formatExternalUrl(liveLink);
  const formattedGithubLink = formatExternalUrl(githubLink);
  const techList = Array.isArray(projectTechStack) ? projectTechStack.filter(Boolean) : [];
  const imageUrl = projectImage ? optimizeCloudinaryUrl(projectImage, layout === "spotlight" ? 1280 : 840) : "";
  const isRemote = imageUrl.startsWith("http");
  const displayNumber =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : undefined;
  const plainDesc = stripMarkdown(projectDesc || "");
  const detailHref = _id ? `/projects/${_id}` : "/projects/all-projects";

  if (layout === "spotlight") {
    return (
      <article className="group relative grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#292929] bg-[#171717] overflow-hidden transition-colors duration-300 hover:border-[#3f3f3f]">
        {/* Visual Preview */}
        <Link
          href={detailHref}
          aria-label={`Inspect ${projectName}`}
          className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-[#111111] overflow-hidden block"
        >
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={`Preview screenshot of ${projectName}`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              unoptimized={isRemote}
            />
          ) : (
            <div className="absolute inset-0 editorial-grid-lines flex items-center justify-center p-8">
              <span className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-[-0.03em] text-[#2f2f2f] text-center">
                {projectName}
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#090909]/45 via-transparent to-transparent"
          />

          {/* Subtle indicator pill */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            {displayNumber && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-white/15 bg-[#090909]/80 backdrop-blur-sm font-mono text-[10px] tracking-[0.18em] text-[#F2F0EB]">
                {displayNumber}
              </span>
            )}
            {featured && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#818CF8]/40 bg-[#090909]/80 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.16em] text-[#C7D2FE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" aria-hidden="true" />
                Featured
              </span>
            )}
          </div>
        </Link>

        {/* Content Panel */}
        <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#292929]">
          <div>
            {projectSubDesc && (
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8] mb-3">
                {projectSubDesc}
              </p>
            )}
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F2F0EB] mb-4">
              <Link href={detailHref} className="hover:text-white transition-colors">
                {projectName}
              </Link>
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#999999] line-clamp-4 mb-6">
              {plainDesc}
            </p>

            {techList.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8" aria-label="Technology stack">
                {techList.slice(0, 6).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-1 rounded-md border border-[#292929] bg-[#111111] font-mono text-[11px] text-[#D8D5CF]"
                  >
                    {tag}
                  </span>
                ))}
                {techList.length > 6 && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#111111] font-mono text-[11px] text-[#878787]">
                    +{techList.length - 6}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-[#292929] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={detailHref}
              className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#F2F0EB] hover:text-[#C7D2FE] transition-colors min-h-[44px]"
            >
              <span>View Project</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <div className="flex items-center gap-2">
              {formattedGithubLink && (
                <a
                  href={formattedGithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Source code for ${projectName} on GitHub (opens in new tab)`}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[#292929] bg-[#111111] text-xs font-medium text-[#D8D5CF] hover:text-[#F2F0EB] hover:border-[#404040] transition-colors"
                >
                  <GitHubMark className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
              )}
              {formattedLiveLink && (
                <a
                  href={formattedLiveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo for ${projectName} (opens in new tab)`}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-[#F2F0EB] text-xs font-semibold text-[#090909] hover:bg-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col h-full rounded-2xl border border-[#292929] bg-[#171717] overflow-hidden transition-all duration-300 hover:border-[#3f3f3f] hover:-translate-y-0.5"
      )}
    >
      {/* Visual Preview */}
      <Link
        href={detailHref}
        aria-label={`Inspect ${projectName}`}
        className="relative aspect-[16/10] w-full bg-[#111111] overflow-hidden block shrink-0"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`Preview screenshot of ${projectName}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            unoptimized={isRemote}
          />
        ) : (
          <div className="absolute inset-0 editorial-grid-lines flex items-center justify-center p-6">
            <span className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] text-[#2f2f2f] text-center">
              {projectName}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/50 via-transparent to-transparent"
        />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          {displayNumber && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-white/15 bg-[#090909]/80 backdrop-blur-sm font-mono text-[10px] tracking-[0.18em] text-[#F2F0EB]">
              {displayNumber}
            </span>
          )}
          {featured && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#818CF8]/40 bg-[#090909]/80 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.16em] text-[#C7D2FE]">
              Featured
            </span>
          )}
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 border-t border-[#292929]">
        {projectSubDesc && (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818CF8] mb-2">
            {projectSubDesc}
          </p>
        )}

        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#F2F0EB] mb-2.5 line-clamp-1">
          <Link href={detailHref} className="hover:text-white transition-colors">
            {projectName}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-[#999999] line-clamp-3 mb-5 flex-1">
          {plainDesc}
        </p>

        {techList.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-6" aria-label="Technology stack">
            {techList.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md border border-[#292929] bg-[#111111] font-mono text-[10px] text-[#D8D5CF]"
              >
                {tag}
              </span>
            ))}
            {techList.length > 4 && (
              <span className="px-2 py-1 rounded-md bg-[#111111] font-mono text-[10px] text-[#878787]">
                +{techList.length - 4}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-[#242424] flex items-center justify-between gap-3">
          <Link
            href={detailHref}
            className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2F0EB] hover:text-[#C7D2FE] transition-colors min-h-[44px]"
          >
            <span>Details</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-2">
            {formattedGithubLink && (
              <a
                href={formattedGithubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source code for ${projectName} on GitHub (opens in new tab)`}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[#292929] bg-[#111111] text-[11px] font-medium text-[#D8D5CF] hover:text-[#F2F0EB] hover:border-[#404040] transition-colors"
              >
                <GitHubMark className="w-3.5 h-3.5" />
                <span>Code</span>
              </a>
            )}
            {formattedLiveLink && (
              <a
                href={formattedLiveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${projectName} (opens in new tab)`}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#F2F0EB] text-[11px] font-semibold text-[#090909] hover:bg-white transition-colors"
              >
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                <span>Live</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
