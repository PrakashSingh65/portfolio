import Image from "next/image";
import { ABOUT_PILLARS, SITE, optimizeCloudinaryUrl } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/EditorialMotion";

interface AboutSectionProps {
  description?: string;
  image?: string;
  name?: string;
}

export default function AboutSection({
  description,
  image,
  name = SITE.name,
}: AboutSectionProps) {
  const imageUrl = optimizeCloudinaryUrl(image || "/profilePic.png", 640);
  const isRemote = imageUrl.startsWith("http");

  const leadText =
    description?.trim() ||
    "I'm a Full-Stack Developer passionate about building scalable applications, AI-powered solutions, and meaningful digital products. I enjoy working across frontend, backend, databases, and modern AI technologies to turn complex ideas into practical software.";

  return (
    <section
      id="about"
      aria-label="About"
      className="relative w-full py-24 md:py-32 bg-[#090909] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering thoughtful software end-to-end."
        />

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Meta & Portrait */}
          <Reveal className="lg:col-span-4 space-y-6" y={20}>
            <div className="relative aspect-[4/4] w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#292929] bg-[#111111]">
              <Image
                src={imageUrl}
                alt={`${name} profile portrait`}
                fill
                sizes="(max-width: 1024px) 300px, 300px"
                className="object-cover object-top grayscale-[30%] contrast-[1.05]"
                unoptimized={isRemote}
              />
            </div>

            <dl className="divide-y divide-[#1e1e1e] border-y border-[#1e1e1e] text-sm max-w-[300px]">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#878787]">
                  Status
                </dt>
                <dd className="inline-flex items-center gap-2 text-[#F2F0EB] font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" aria-hidden="true" />
                  Available
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#878787]">
                  Base
                </dt>
                <dd className="text-[#F2F0EB] text-right">Varanasi, India</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#878787]">
                  Focus
                </dt>
                <dd className="text-[#F2F0EB] text-right">Full-Stack &amp; AI</dd>
              </div>
            </dl>
          </Reveal>

          {/* Right Editorial Prose */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal y={24} delay={0.08}>
              <p className="font-display text-xl sm:text-2xl md:text-[1.9rem] leading-[1.4] tracking-[-0.02em] text-[#F2F0EB] whitespace-pre-wrap">
                {leadText}
              </p>
            </Reveal>

            <Reveal y={18} delay={0.14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[#1e1e1e]">
                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                    Philosophy
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#999999] leading-relaxed">
                    Favor clarity over cleverness, reliable architecture over hype, and crisp interfaces that stay fast under real-world use.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                    Current Focus
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#999999] leading-relaxed">
                    {SITE.education.degree} graduate ({SITE.education.institution}, 2026) deepening hands-on work in full-stack TypeScript, Python backends, RAG systems, and AI agent workflows.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Three Supporting Pillar Cards */}
        <StaggerGroup
          stagger={0.1}
          className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {ABOUT_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.index}>
              <div className="group h-full rounded-2xl border border-[#292929] bg-[#111111] p-7 md:p-8 transition-colors duration-300 hover:bg-[#171717] hover:border-[#3d3d3d] flex flex-col justify-between">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#818CF8]">
                    {pillar.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#292929] group-hover:w-12 group-hover:bg-[#818CF8]/60 transition-all duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F2F0EB] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#999999]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
