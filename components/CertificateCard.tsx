"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { optimizeCloudinaryUrl } from "@/lib/site";

interface CertificateCardProps {
  imageUrl: string;
  title?: string;
  issuer?: string;
  date?: string;
  onClick?: () => void;
}

export default function CertificateCard({
  imageUrl,
  title,
  issuer,
  date,
  onClick,
}: CertificateCardProps) {
  const optimized = optimizeCloudinaryUrl(imageUrl, 800);
  const isRemote = optimized.startsWith("http");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={title ? `Preview certificate: ${title}` : "Preview certificate full screen"}
      className="group h-full w-full text-left flex flex-col rounded-2xl border border-[#292929] bg-[#171717] overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#3f3f3f] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
    >
      <div className="relative aspect-[4/3] w-full bg-[#111111] overflow-hidden">
        <Image
          src={optimized}
          alt={title || "Certificate credential"}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          unoptimized={isRemote}
        />
      </div>

      <div className="p-5 border-t border-[#292929] flex items-end justify-between gap-3 mt-auto">
        <div className="min-w-0">
          {title ? (
            <h3 className="font-display text-base font-semibold text-[#F2F0EB] truncate">
              {title}
            </h3>
          ) : (
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D5CF]">
              Verified Credential
            </h3>
          )}
          {(issuer || date) && (
            <p className="mt-1 font-mono text-[11px] text-[#999999] truncate">
              {[issuer, date].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>

        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#292929] text-[#999999] group-hover:text-[#F2F0EB] group-hover:border-[#818CF8]/60 transition-colors">
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
