"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors cursor-pointer min-h-[44px] px-2"
    >
      <span>Back to top</span>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#292929] group-hover:border-[#818CF8]/60 group-hover:-translate-y-0.5 transition-all">
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}
