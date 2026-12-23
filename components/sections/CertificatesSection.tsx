import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCertificatesData } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import CertificateGallery from "@/components/CertificateGallery";
import { Reveal } from "@/components/motion/EditorialMotion";

export default async function CertificatesSection() {
  const certificates = await getCertificatesData(3);

  return (
    <section
      id="certificates"
      aria-label="Certifications"
      className="relative w-full py-24 md:py-32 bg-[#090909] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Credentials"
          title="Certifications."
          subtitle="Verified course completions and technical credentials."
          rightSlot={
            <Link
              href="/certificate/all-certificate"
              className="group inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#292929] bg-[#090909] text-xs font-mono uppercase tracking-[0.16em] text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
            >
              <span>All Certificates</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <Reveal y={20}>
          <CertificateGallery certificates={certificates} limit={3} />
        </Reveal>
      </div>
    </section>
  );
}
