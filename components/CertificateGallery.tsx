"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import CertificateCard from "./CertificateCard";
import { ICertificate } from "../models/certificate.model";
import { EDITORIAL_EASE } from "@/components/motion/EditorialMotion";

interface CertificateGalleryProps {
  certificates: ICertificate[];
  limit?: number;
}

export default function CertificateGallery({
  certificates,
  limit,
}: CertificateGalleryProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const displayedCertificates = limit
    ? certificates.slice(0, limit)
    : certificates;

  const selectedCert = selectedId
    ? certificates.find((c) => c._id === selectedId)
    : null;

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedId]);

  if (displayedCertificates.length === 0) {
    return (
      <div className="rounded-2xl border border-[#292929] bg-[#171717] p-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#878787]">
          No certificates published yet
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedCertificates.map((cert) => {
          const url = cert.imageUrl || cert.image || "";
          if (!url) return null;
          return (
            <CertificateCard
              key={cert._id || url}
              imageUrl={url}
              title={cert.title}
              issuer={cert.issuer}
              date={cert.date}
              onClick={() => setSelectedId((cert._id as string) || url)}
            />
          );
        })}
      </div>

      <AnimatePresence>
        {selectedCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title || "Certificate Preview"}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-[#090909]/90 backdrop-blur-md"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-5xl z-10 rounded-2xl border border-[#292929] bg-[#111111] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#292929]">
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-semibold text-[#F2F0EB] truncate">
                    {selectedCert.title || "Certificate Credential"}
                  </p>
                  {(selectedCert.issuer || selectedCert.date) && (
                    <p className="font-mono text-[11px] text-[#999999] truncate">
                      {[selectedCert.issuer, selectedCert.date]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#F2F0EB] hover:border-[#404040] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative w-full h-[70vh] bg-[#090909] p-4">
                <Image
                  src={selectedCert.imageUrl || selectedCert.image || ""}
                  alt={selectedCert.title || "Certificate full view"}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  priority
                  unoptimized={(
                    selectedCert.imageUrl ||
                    selectedCert.image ||
                    ""
                  ).startsWith("http")}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
