import { getSkillsData } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import SkillGrid from "@/components/SkillGrid";

export default async function SkillsSection() {
  const skills = await getSkillsData();

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative w-full py-24 md:py-32 bg-[#090909] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Technical Stack"
          title="Tools & technologies."
          subtitle="Technologies I reach for daily to ship reliable web platforms, APIs, databases, and AI-enabled products."
        />

        <SkillGrid skills={skills} />
      </div>
    </section>
  );
}
