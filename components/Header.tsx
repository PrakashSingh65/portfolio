import NavbarClient from "@/components/NavbarClient";
import { getIntroData } from "@/lib/data";
import { SITE } from "@/lib/site";

export default async function Header() {
  const intro = await getIntroData();
  return <NavbarClient resumeUrl={intro?.file} navLinks={SITE.navLinks} />;
}
