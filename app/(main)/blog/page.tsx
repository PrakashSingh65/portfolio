import BlogSection from "@/components/sections/BlogSection";
import Link from "next/link";
import { getBlogsData } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical articles, notes, and engineering insights by Prakash Singh.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const blogs = await getBlogsData(2);

  if (blogs.length === 0) {
    return (
      <div className="min-h-[70vh] pt-32 pb-24 px-5 flex items-center justify-center bg-[#090909]">
        <div className="text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#818CF8]">
            Writing
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#F2F0EB]">
            No articles published yet.
          </h1>
          <Link
            href="/"
            className="inline-flex items-center h-11 px-6 rounded-full border border-[#292929] bg-[#111111] text-sm text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
          >
            Return home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <BlogSection />
    </div>
  );
}
