import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBlogsData } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import MainBlogCard from "@/components/MainBlogCart";
import { StaggerGroup, StaggerItem } from "@/components/motion/EditorialMotion";

export default async function BlogSection() {
  const blogs = await getBlogsData(2);

  if (blogs.length === 0) return null;

  return (
    <section
      id="blog"
      aria-label="Writing and Technical Articles"
      className="relative w-full py-24 md:py-32 bg-[#111111] border-b border-[#1c1c1c]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          eyebrow="Writing"
          title="Notes & articles."
          subtitle="Technical deep-dives and engineering notes from building real applications."
          rightSlot={
            <Link
              href="/blog/all-blogs"
              className="group inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#292929] bg-[#090909] text-xs font-mono uppercase tracking-[0.16em] text-[#F2F0EB] hover:border-[#818CF8]/60 transition-colors"
            >
              <span>All Articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <StaggerGroup
          stagger={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {blogs.map((blog) => (
            <StaggerItem key={blog._id}>
              <MainBlogCard
                _id={blog._id!}
                title={blog.title}
                image={blog.image}
                tags={blog.tags}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
