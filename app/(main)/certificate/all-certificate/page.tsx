import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCertificatesData } from "@/lib/data";
import CertificateGallery from "@/components/CertificateGallery";
import { SectionHeader } from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Certificates",
  description:
    "Browse verified certifications, course completions, and credentials earned by Prakash Singh.",
};

export const revalidate = 60;

export default async function AllCertificatePage() {
  const certificates = await getCertificatesData();

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#090909]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8">
          <Link
            href="/#certificates"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <SectionHeader
          index="06"
          eyebrow="Complete Archive"
          title="All Certificates."
          subtitle="Verified technical credentials, coursework, and certifications."
        />

        <CertificateGallery certificates={certificates} />
      </div>
    </div>
  );
}
