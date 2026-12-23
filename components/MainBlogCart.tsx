import React from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { optimizeCloudinaryUrl } from "@/lib/site";

interface MainBlogCardProps {
  _id: string;
  title: string;
  image?: string;
  tags?: string[];
}

const MainBlogCard: React.FC<MainBlogCardProps> = ({
  _id,
  title,
  image,
  tags = [],
}) => {
  const imageUrl = image ? optimizeCloudinaryUrl(image, 800) : "";
  const isRemote = imageUrl.startsWith("http");

  return (
    <article className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-[#292929] bg-[#171717] transition-all duration-300 hover:border-[#3f3f3f] hover:-translate-y-0.5">
      <Link
        href={`/blog/${_id}`}
        aria-label={`Read article: ${title}`}
        className="relative aspect-[16/9] w-full overflow-hidden bg-[#111111] block shrink-0"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`Cover image for ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            unoptimized={isRemote}
          />
        ) : (
          <div className="absolute inset-0 editorial-grid-lines flex items-center justify-center p-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#555555]">
              Article
            </span>
          </div>
        )}
      </Link>

      <div className="p-6 sm:p-7 flex flex-col flex-1 border-t border-[#292929]">
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3" aria-label="Categories">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md border border-[#292929] bg-[#111111] font-mono text-[10px] uppercase tracking-[0.1em] text-[#CFCBC4]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F2F0EB] line-clamp-2 mb-5 flex-1">
          <Link href={`/blog/${_id}`} className="hover:text-white transition-colors">
            {title}
          </Link>
        </h3>

        <div className="mt-auto pt-4 border-t border-[#242424] flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#878787]">
            Writing
          </span>
          <Link
            href={`/blog/${_id}`}
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2F0EB] hover:text-[#C7D2FE] transition-colors min-h-[44px]"
          >
            <span>Read Article</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default MainBlogCard;
