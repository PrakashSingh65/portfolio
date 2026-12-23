import React from "react";
import mongoose from "mongoose";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ConnectDB } from "@/lib/db";
import Blog, { IBlog } from "@/models/blog.model";
import { MarkdownRender } from "@/components/MarkdownRender";
import { optimizeCloudinaryUrl, SITE } from "@/lib/site";
import type { Metadata } from "next";

export const revalidate = 60;

async function fetchBlog(id: string): Promise<IBlog | null> {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;
    await ConnectDB();
    const blog = await Blog.findById(id).lean<IBlog>();
    if (!blog) return null;

    return {
      ...blog,
      _id: blog._id?.toString(),
    };
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const blog = await fetchBlog(id);
  if (!blog) return { title: "Article Not Found" };

  return {
    title: blog.title,
    description: blog.content?.slice(0, 160) || `Read article: ${blog.title}`,
    openGraph: {
      title: `${blog.title} | ${SITE.name}`,
      description: blog.content?.slice(0, 160) || `Read article: ${blog.title}`,
      images: blog.image ? [{ url: blog.image }] : [],
    },
  };
}

export default async function BlogPageById({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = await fetchBlog(id);

  if (!blog) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center bg-[#090909] px-5">
        <div className="text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#818CF8]">
            404
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#F2F0EB]">
            Article not found.
          </h1>
          <Link
            href="/blog/all-blogs"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#292929] bg-[#111111] text-sm text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Articles</span>
          </Link>
        </div>
      </div>
    );
  }

  const imageUrl = blog.image ? optimizeCloudinaryUrl(blog.image, 1400) : "";

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#090909]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
        <Link
          href="/blog/all-blogs"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999] hover:text-[#F2F0EB] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Articles</span>
        </Link>

        <header className="space-y-5 pb-8 border-b border-[#292929]">
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md border border-[#292929] bg-[#111111] font-mono text-[10px] uppercase tracking-[0.12em] text-[#CFCBC4]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#F2F0EB]">
            {blog.title}
          </h1>
        </header>

        {imageUrl && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#292929] bg-[#111111]">
            <Image
              src={imageUrl}
              alt={`Cover illustration for ${blog.title}`}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
              priority
              unoptimized={imageUrl.startsWith("http")}
            />
          </div>
        )}

        <article className="editorial-prose max-w-none">
          <MarkdownRender content={blog.content} />
        </article>
      </div>
    </div>
  );
}
