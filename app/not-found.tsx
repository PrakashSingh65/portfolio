import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-5 text-center bg-[#090909]">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#818CF8] mb-4">
        Error 404
      </p>
      <h1 className="font-display text-5xl sm:text-7xl font-semibold tracking-[-0.04em] text-[#F2F0EB] mb-4">
        Page not found.
      </h1>
      <p className="text-sm sm:text-base text-[#999999] max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#F2F0EB] text-[#090909] text-sm font-semibold hover:bg-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
