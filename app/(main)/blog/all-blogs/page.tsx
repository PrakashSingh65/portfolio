import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBlogsData } from "@/lib/data";
import MainBlogCard from "@/components/MainBlogCart";
import { SectionHeader } from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Articles",
  description:
    "Read technical deep-dives, notes, and engineering insights written by Prakash Singh.",
};

export const revalidate = 60;

export default async function AllBlogsPage() {
  const blogs = await getBlogsData();

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#090909]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <SectionHeader
          index="07"
          eyebrow="Complete Archive"
          title="All Writing."
          subtitle="Notes on software engineering, web performance, and full-stack product development."
        />

        {blogs.length === 0 ? (
          <div className="rounded-2xl border border-[#292929] bg-[#111111] p-12 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#878787]">
              No articles published yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {blogs.map((blog) => (
              <MainBlogCard
                key={blog._id}
                _id={blog._id!}
                title={blog.title}
                image={blog.image}
                tags={blog.tags}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
