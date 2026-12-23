import CertificatesSection from "@/components/sections/CertificatesSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Verified certifications and credentials earned by Prakash Singh.",
};

export const revalidate = 60;

export default async function CertificatePage() {
  return (
    <div className="pt-16">
      <CertificatesSection />
    </div>
  );
}
