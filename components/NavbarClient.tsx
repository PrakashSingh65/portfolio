"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { EDITORIAL_EASE } from "@/components/motion/EditorialMotion";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly sectionId: string;
}

interface NavbarClientProps {
  resumeUrl?: string;
  navLinks?: ReadonlyArray<NavLinkItem>;
}

export default function NavbarClient({
  resumeUrl,
  navLinks = SITE.navLinks,
}: NavbarClientProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [scrollSection, setScrollSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const routeSection = pathname.startsWith("/projects")
    ? "projects"
    : pathname.startsWith("/certificate")
      ? "certificates"
      : pathname.startsWith("/about")
        ? "about"
        : pathname.startsWith("/contact")
          ? "contact"
          : "";

  const activeSection = isHome ? scrollSection : routeSection;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section on homepage via IntersectionObserver
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = navLinks.map((l) => l.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setScrollSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, navLinks]);

  // Close mobile menu on Escape & lock body scroll when open
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      setMobileOpen(false);
      if (isHome) {
        const target = document.getElementById(sectionId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          setScrollSection(sectionId);
          window.history.replaceState(null, "", `#${sectionId}`);
        }
      }
    },
    [isHome]
  );

  const hasResume = Boolean(resumeUrl && resumeUrl !== "#");

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#090909]/88 backdrop-blur-md border-b border-[#292929]"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setScrollSection("home");
                setMobileOpen(false);
              }
            }}
            aria-label={`${SITE.name} — Home`}
            className="group inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#818CF8] rounded-sm"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#292929] bg-[#111111] font-mono text-[11px] font-semibold tracking-wider text-[#F2F0EB] group-hover:border-[#818CF8]/60 transition-colors">
              {SITE.shortName}
            </span>
            <span className="font-display text-sm md:text-[15px] font-semibold tracking-[-0.02em] text-[#F2F0EB] whitespace-nowrap">
              {SITE.name}
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1 rounded-full border border-[#292929]/90 bg-[#111111]/75 px-2 py-1.5 backdrop-blur-sm"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <Link
                  key={link.sectionId}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.sectionId)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "text-[#F2F0EB]"
                      : "text-[#999999] hover:text-[#F2F0EB]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#1f1f1f] border border-[#333333]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Compact availability status on lg+ */}
            <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#292929] bg-[#111111]/80">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#818CF8] opacity-70" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#818CF8]" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#999999] whitespace-nowrap">
                Open to work
              </span>
            </div>

            {hasResume ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume PDF (opens in new tab)"
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#F2F0EB] text-[#090909] text-xs font-semibold tracking-tight hover:bg-white transition-colors whitespace-nowrap"
              >
                Resume
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/resume"
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#F2F0EB] text-[#090909] text-xs font-semibold tracking-tight hover:bg-white transition-colors whitespace-nowrap"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            )}

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#292929] bg-[#111111] text-[#F2F0EB] hover:border-[#404040] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Full-Screen Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#090909]/98 backdrop-blur-xl xl:hidden flex flex-col pt-24 pb-10 px-6 sm:px-10 overflow-y-auto"
          >
            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <motion.div
                    key={link.sectionId}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.4,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.sectionId)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] transition-colors",
                        isActive
                          ? "text-[#F2F0EB]"
                          : "text-[#999999] hover:text-[#F2F0EB]"
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#818CF8]">
                          0{idx + 1}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className="w-5 h-5 text-[#666666]"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-auto pt-8 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#818CF8]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#999999]">
                    {SITE.availability}
                  </span>
                </div>
                {hasResume ? (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#F2F0EB] text-[#090909] text-xs font-semibold"
                  >
                    Resume
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/resume"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#F2F0EB] text-[#090909] text-xs font-semibold"
                  >
                    Resume
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#999999]">
                <a href={SITE.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2F0EB]">
                  GitHub
                </a>
                <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2F0EB]">
                  LinkedIn
                </a>
                <a href={SITE.socials.x} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2F0EB]">
                  X / Twitter
                </a>
                <a href={`mailto:${SITE.email}`} className="hover:text-[#F2F0EB]">
                  {SITE.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
