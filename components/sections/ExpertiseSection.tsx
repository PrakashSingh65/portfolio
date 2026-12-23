import { EXPERTISE_CATEGORIES } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/EditorialMotion";

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-label="Engineering Expertise"
      className="relative w-full py-24 md:py-32 bg-[#111111] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          eyebrow="Expertise"
          title="Core engineering disciplines."
          subtitle="Structured capabilities across the full product stack — from interface craft and API design to applied AI systems."
        />

        <StaggerGroup
          stagger={0.07}
          className="divide-y divide-[#292929] border-b border-[#292929]"
        >
          {EXPERTISE_CATEGORIES.map((category) => (
            <StaggerItem key={category.index} y={18}>
              <div className="group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8 md:py-10 transition-colors duration-300 hover:bg-[#171717]/60 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-xl">
                {/* Index & Title */}
                <div className="lg:col-span-4 flex items-baseline gap-5">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#818CF8] shrink-0">
                    {category.index}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#F2F0EB] group-hover:translate-x-1 transition-transform duration-300">
                    {category.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#999999]">
                    {category.description}
                  </p>
                </div>

                {/* Technology Badges */}
                <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-2">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1 rounded-full border border-[#292929] bg-[#090909] font-mono text-[11px] text-[#D8D5CF] group-hover:border-[#3d3d3d] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
