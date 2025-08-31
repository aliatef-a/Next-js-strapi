"use client";
import { ChevronLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const blogPosts = [
  {
    id: "legal-trends-2025",
    title: "Top Legal Trends to Watch in 2025",
    excerpt:
      "Explore the latest legal trends shaping the industry, from AI regulations to data privacy laws.",
    date: "August 25, 2025",
    image: "/images/blog-legal-trends.jpg", // ⬅️ Add your real image here
  },
  {
    id: "tech-law-integration",
    title: "How Technology is Transforming Legal Services",
    excerpt:
      "Discover how AI, blockchain, and cloud solutions are revolutionizing the legal landscape.",
    date: "August 20, 2025",
    image: "/images/blog-tech-law.jpg", // ⬅️ Add your real image here
  },
  // add more posts...
];

export default function BlogContent() {
  const router = useRouter();

  return (
    <div className="container py-12 px-4 sm:px-6 md:px-12 lg:px-20">
      {/* Back button */}
      <div className="my-6">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 rounded-full  px-3 py-2 text-[#4B2615] hover:bg-[#4B2615]/20 transition"
          aria-label="Go back"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="font-semibold text-sm">Back</span>
        </button>
      </div>

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-[#4B2615] text-xl sm:text-2xl md:text-3xl font-extrabold leading-tight">
          Latest Blog Posts
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#1E1E1E]/90 max-w-2xl">
          Stay updated with expert insights and practical guides from our legal
          and tech teams.
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blogs/${post.id}`}
            className="group relative block overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
          >
            {/* Blog Thumbnail */}
            <div className="relative w-full h-40 sm:h-48 md:h-56 lg:h-48 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col h-full">
              <h3 className="text-[#4B2615] text-lg md:text-xl font-semibold leading-snug line-clamp-2">
                {post.title}
              </h3>

              <p className="text-[#1E1E1E] text-sm sm:text-base mt-3 leading-relaxed line-clamp-3 flex-1">
                {post.excerpt}
              </p>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-gray-500">{post.date}</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#4B2615] group-hover:translate-x-1 transition-transform">
                  Read more
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
