import { getIntroData } from "@/lib/data";
import HeroSection from "@/components/sections/HeroSection";

export const revalidate = 60;

export default async function IntroPage() {
  const intro = await getIntroData();
  return <HeroSection data={intro} />;
}
