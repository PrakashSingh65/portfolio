"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SITE, optimizeCloudinaryUrl } from "@/lib/site";
import { EDITORIAL_EASE } from "@/components/motion/EditorialMotion";

interface HeroSectionProps {
  data: {
    name?: string;
    description?: string;
    techStack?: string[];
    image?: string;
    file?: string;
  } | null;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const name = (data?.name || SITE.name).trim();
  const description = data?.description?.trim() || SITE.tagline;
  const rawImage = data?.image?.trim() || "/hero-profile.png";
  const imageUrl = optimizeCloudinaryUrl(rawImage, 960);
  const isRemote = imageUrl.startsWith("http");
  const resumeUrl = data?.file && data.file !== "#" ? data.file : "";

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE.heroRoles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused]);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative w-full min-h-[100svh] flex flex-col justify-between pt-24 md:pt-28 pb-8 md:pb-10 overflow-hidden border-b border-[#1c1c1c]"
    >
      {/* Subtle architectural hairline grid & restrained studio light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-lines opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_40%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#818CF8]/[0.055] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#F2F0EB]/[0.025] blur-[120px]"
      />

      {/* Main Split Editorial Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 flex-1 flex items-center py-6 lg:py-10">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column — Monumental Typography */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="flex items-center gap-3 mb-7"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#818CF8]"
              />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#999999]">
                Hello, I&apos;m {name.toUpperCase()}
              </span>
            </motion.div>

            {/* Primary Display Headline */}
            <h1 className="font-display font-semibold uppercase text-[#F2F0EB] tracking-[-0.045em] leading-[0.9] text-[clamp(3.1rem,8.4vw,7.1rem)]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
                >
                  Full-Stack
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  className="block text-[#F2F0EB]/90"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
                >
                  Developer
                </motion.span>
              </span>
            </h1>

            {/* Animated Role Descriptor */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EDITORIAL_EASE }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className="mt-7 flex items-center gap-3 min-h-[28px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8] shrink-0" aria-hidden="true" />
              <span className="sr-only">
                Roles: {SITE.heroRoles.join(", ")}
              </span>
              <div className="relative h-7 overflow-hidden" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={SITE.heroRoles[roleIndex]}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                    className="inline-block font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#D8D5CF]"
                  >
                    {SITE.heroRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Supporting Statement */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-xl text-base sm:text-lg md:text-[1.15rem] text-[#999999] leading-[1.65]"
            >
              {description}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold tracking-tight hover:bg-white transition-all duration-200"
              >
                View Projects
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-[#292929] bg-[#111111]/80 text-[#F2F0EB] text-sm font-medium hover:border-[#818CF8]/60 hover:bg-[#171717] transition-all duration-200"
              >
                Contact Me
              </Link>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Resume PDF (opens in new tab)"
                  className="inline-flex items-center gap-2 h-12 px-5 rounded-full text-sm font-medium text-[#999999] hover:text-[#F2F0EB] transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>CV</span>
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Column — Editorial Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.figure
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.2, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px]"
            >
              {/* Subtle outer hairline corner accents */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 pointer-events-none rounded-[1.5rem] border border-[#1d1d1d] hidden sm:block"
              />
              <div className="group relative overflow-hidden rounded-2xl border border-[#292929] bg-[#111111]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111111]">
                  <Image
                    src={imageUrl}
                    alt={`${name} — Full-Stack Developer`}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 440px"
                    className="object-cover object-top grayscale-[22%] contrast-[1.06] brightness-[0.94] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    priority
                    fetchPriority="high"
                    unoptimized={isRemote}
                  />
                  {/* Soft editorial dark vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/15"
                  />
                  {/* Subtle top hairline shimmer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2F0EB]/25 to-transparent"
                  />
                </div>

                {/* Minimal caption bar */}
                <figcaption className="flex items-center justify-between gap-4 border-t border-[#292929] bg-[#111111] px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                    Portrait / 01
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2F0EB]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" aria-hidden="true" />
                    Varanasi, IN
                  </span>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Rail — Socials & Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6, ease: EDITORIAL_EASE }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-6 border-t border-[#1c1c1c]/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-6">
          {[
            { label: "GitHub", href: SITE.socials.github },
            { label: "LinkedIn", href: SITE.socials.linkedin },
            { label: "X / Twitter", href: SITE.socials.x },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRight
                className="w-3 h-3 text-[#666666] group-hover:text-[#818CF8] transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999] hover:text-[#F2F0EB] transition-colors"
        >
          <span>Scroll to explore</span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#292929] group-hover:border-[#818CF8]/60 transition-colors">
            <ArrowDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
