import { getAboutData, getIntroData } from "@/lib/data";
import AboutSection from "@/components/sections/AboutSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Prakash Singh — Full-Stack Developer focused on scalable web applications and AI-powered systems.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const [about, intro] = await Promise.all([getAboutData(), getIntroData()]);
  return (
    <div className="pt-16">
      <AboutSection
        description={about?.description}
        image={intro?.image}
        name={intro?.name}
      />
    </div>
  );
}
