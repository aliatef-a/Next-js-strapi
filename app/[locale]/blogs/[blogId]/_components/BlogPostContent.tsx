"use client";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type BlogPost = {
  title: string;
  content: string;
  date: string;
};

export default function BlogPostContent({ post }: { post: BlogPost }) {
  const router = useRouter();

  return (
    <div className="container py-12">
      {/* Back button */}
      <div
        onClick={() => router.back()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && router.back()}
        className="flex items-center gap-1 text-[#4B2615] cursor-pointer my-8"
      >
        <ChevronLeft />
        <p className="font-semibold">Back</p>
      </div>

      {/* Blog post content */}
      <div className="my-12">
        <h2 className="text-[#4B2615] text-sm sm:text-base md:text-lg font-bold leading-snug">
          {post.title}
        </h2>
        <p className="text-xs text-gray-500 mt-2">{post.date}</p>
        <div className="mt-4 flex items-start gap-3 border-l-4 border-gray-200 pl-4 px-4 sm:px-6 md:px-12 lg:px-20">
          <span className="w-2 h-2 mt-2 bg-[#4B2615] hidden md:block"></span>
          <div>
            <p className="text-xs sm:text-sm md:text-base text-[#1E1E1E] leading-relaxed max-w-4xl">
              {post.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
