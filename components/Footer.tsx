import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { BackToTopButton } from "@/components/BackToTopButton";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#292929] bg-[#090909]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1e1e1e]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 group"
              aria-label={`${SITE.name} — Home`}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292929] bg-[#111111] font-mono text-xs font-semibold text-[#F2F0EB] group-hover:border-[#818CF8]/60 transition-colors">
                {SITE.shortName}
              </span>
              <span className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F2F0EB]">
                {SITE.name}
              </span>
            </Link>
            <p className="text-sm text-[#999999] max-w-sm leading-relaxed">
              {SITE.tagline}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#878787]">
              {SITE.location}
            </p>
          </div>

          {/* Navigation Shortcuts */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#878787]">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {SITE.navLinks.map((link) => (
                <li key={link.sectionId}>
                  <Link
                    href={link.href}
                    className="text-[#999999] hover:text-[#F2F0EB] transition-colors editorial-link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog/all-blogs"
                  className="text-[#999999] hover:text-[#F2F0EB] transition-colors editorial-link"
                >
                  Writing
                </Link>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="text-[#999999] hover:text-[#F2F0EB] transition-colors editorial-link"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#878787]">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "GitHub", href: SITE.socials.github },
                { label: "LinkedIn", href: SITE.socials.linkedin },
                { label: "X / Twitter", href: SITE.socials.x },
                { label: "Email", href: `mailto:${SITE.email}` },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-1.5 text-[#999999] hover:text-[#F2F0EB] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#818CF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#878787] text-center sm:text-left">
            © {year} {SITE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
