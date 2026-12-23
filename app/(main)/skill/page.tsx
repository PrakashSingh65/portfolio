import SkillsSection from "@/components/sections/SkillsSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills & Technologies",
  description:
    "Technical stack and engineering tools used by Prakash Singh across frontend, backend, databases, and AI.",
};

export const revalidate = 60;

export default async function SkillPage() {
  return (
    <div className="pt-16">
      <SkillsSection />
    </div>
  );
}
