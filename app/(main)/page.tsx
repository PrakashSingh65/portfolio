import React from "react";
import { getIntroData, getAboutData } from "@/lib/data";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import BlogSection from "@/components/sections/BlogSection";
import GithubActivitySection from "@/components/sections/GithubActivitySection";
import ContactSection from "@/components/sections/ContactSection";

export const revalidate = 60;

export default async function Home() {
  const [intro, about] = await Promise.all([getIntroData(), getAboutData()]);

  return (
    <div className="w-full">
      <HeroSection data={intro} />
      <AboutSection
        description={about?.description}
        image={intro?.image}
        name={intro?.name}
      />
      <ExpertiseSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificatesSection />
      <BlogSection />
      <GithubActivitySection />
      <ContactSection />
    </div>
  );
}
