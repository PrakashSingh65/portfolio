"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { GitHubMark, LinkedInMark, XMark } from "@/components/BrandIcons";
import { Reveal, RevealLine } from "@/components/motion/EditorialMotion";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "error" || status === "unconfigured") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validate = (): Partial<Record<keyof FormState, string>> => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 2)
      next.subject = "Please enter a brief subject.";
    if (form.message.trim().length < 10)
      next.message = "Please enter at least 10 characters.";
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Hello ${SITE.name}`
    );
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}${form.email.trim() ? ` (${form.email.trim()})` : ""}`
    );
    return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setStatus("submitting");
    setFeedback("");
    setErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setFeedback(
          data.message || "Message sent. I will get back to you soon."
        );
        setForm(INITIAL_FORM);
        return;
      }

      if (data?.fieldErrors) {
        setErrors(data.fieldErrors);
      }

      if (data?.code === "EMAIL_NOT_CONFIGURED") {
        setStatus("unconfigured");
        setFeedback(
          data.error ||
            "Email service is not configured yet. Please reach out directly via email."
        );
      } else {
        setStatus("error");
        setFeedback(
          data?.error ||
            "Something went wrong while sending your message. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please try again or email directly."
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-[#090909] px-4 py-3.5 text-sm text-[#F2F0EB] placeholder:text-[#666666] transition-colors focus:outline-none focus:ring-1 focus:ring-[#818CF8] focus:border-[#818CF8]";

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative w-full py-24 md:py-32 bg-[#111111]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Monumental Editorial Heading */}
        <div className="mb-14 md:mb-20">
          <Reveal y={14} duration={0.55}>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs tracking-[0.18em] text-[#818CF8]">
                08
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-[#292929]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#999999]">
                Contact
              </span>
            </div>
          </Reveal>
          <Reveal y={24} delay={0.06} duration={0.75}>
            <h2 className="font-display font-semibold uppercase tracking-[-0.04em] leading-[0.94] text-[#F2F0EB] text-[clamp(2.5rem,6.6vw,5.6rem)] max-w-4xl">
              Have a project
              <br />
              in mind?
            </h2>
          </Reveal>
          <Reveal y={18} delay={0.14} duration={0.65}>
            <p className="mt-6 text-lg md:text-xl text-[#999999] max-w-xl leading-relaxed">
              Let&apos;s build something meaningful together.
            </p>
          </Reveal>
          <RevealLine className="h-px w-full bg-[#292929] mt-10" delay={0.16} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7" y={22}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#292929] bg-[#111111] p-6 sm:p-8 md:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
                  >
                    Name <span className="text-[#818CF8]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={`${inputBase} ${errors.name ? "border-red-500/70" : "border-[#292929] hover:border-[#3d3d3d]"}`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
                  >
                    Email <span className="text-[#818CF8]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={`${inputBase} ${errors.email ? "border-red-500/70" : "border-[#292929] hover:border-[#3d3d3d]"}`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
                >
                  Subject <span className="text-[#818CF8]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, or role"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className={`${inputBase} ${errors.subject ? "border-red-500/70" : "border-[#292929] hover:border-[#3d3d3d]"}`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
                >
                  Message <span className="text-[#818CF8]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you're building, your timeline, or how I can help."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${inputBase} resize-y min-h-[140px] ${errors.message ? "border-red-500/70" : "border-[#292929] hover:border-[#3d3d3d]"}`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-[#818CF8]/40 bg-[#818CF8]/10 p-4 text-sm text-[#E0E7FF]"
                >
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#818CF8] shrink-0" aria-hidden="true" />
                  <p>{feedback}</p>
                </div>
              )}

              {(status === "error" || status === "unconfigured") && (
                <div
                  role="alert"
                  className="flex flex-col gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 mt-0.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <p>{feedback}</p>
                  </div>
                  <div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-200 hover:text-white underline underline-offset-4"
                    >
                      Open in email client instead
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-8 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold tracking-tight hover:bg-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                <span className="font-mono text-[11px] text-[#878787]">
                  Direct email: {SITE.email}
                </span>
              </div>
            </form>
          </Reveal>

          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5 space-y-8" y={22} delay={0.1}>
            <div className="divide-y divide-[#242424] border-y border-[#242424]">
              <div className="py-6 flex items-start gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#111111] text-[#818CF8] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#878787] mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-display text-lg font-medium text-[#F2F0EB] hover:text-[#C7D2FE] transition-colors break-all"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#111111] text-[#818CF8] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#878787] mb-1">
                    Location
                  </p>
                  <p className="font-display text-lg font-medium text-[#F2F0EB]">
                    {SITE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#878787]">
                Social Profiles
              </p>
              <div className="flex flex-col gap-3">
                {[
                  {
                    label: "GitHub",
                    handle: `@${SITE.socials.githubHandle}`,
                    href: SITE.socials.github,
                    icon: <GitHubMark className="w-4 h-4" />,
                  },
                  {
                    label: "LinkedIn",
                    handle: "prakash-singh-rajput",
                    href: SITE.socials.linkedin,
                    icon: <LinkedInMark className="w-4 h-4" />,
                  },
                  {
                    label: "X (Twitter)",
                    handle: SITE.socials.xHandle,
                    href: SITE.socials.x,
                    icon: <XMark className="w-4 h-4" />,
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[#292929] bg-[#111111] px-5 py-4 transition-colors hover:bg-[#171717] hover:border-[#3d3d3d]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-[#999999] group-hover:text-[#F2F0EB] transition-colors">
                        {item.icon}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F2F0EB]">
                          {item.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#878787]">
                          {item.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#666666] group-hover:text-[#818CF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
