import React from "react";
import { Reveal, RevealLine } from "@/components/motion/EditorialMotion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  rightSlot,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-14 md:mb-20 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
        <div className="max-w-3xl">
          <Reveal y={14} duration={0.55}>
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-xs tracking-[0.18em] text-[#818CF8]">
                {index}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-[#292929]"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#999999]">
                {eyebrow}
              </span>
            </div>
          </Reveal>
          <Reveal y={20} delay={0.06} duration={0.65}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.02] text-[#F2F0EB]">
              {title}
            </h2>
          </Reveal>
          {subtitle && (
            <Reveal y={16} delay={0.12} duration={0.6}>
              <p className="mt-4 text-base md:text-lg text-[#999999] max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            </Reveal>
          )}
        </div>
        {rightSlot && (
          <Reveal y={16} delay={0.14} duration={0.6} className="shrink-0">
            {rightSlot}
          </Reveal>
        )}
      </div>
      <RevealLine className="h-px w-full bg-[#292929]" delay={0.1} />
    </div>
  );
}
