
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="border rounded-lg p-4 shadow-md">
          {/* Image placeholder */}
          <Skeleton className="h-40 w-full mb-4 rounded-md" />

          {/* Title placeholder */}
          <Skeleton className="h-6 w-3/4 mb-2 rounded-md" />

          {/* Subtitle / text placeholder */}
          <Skeleton className="h-4 w-5/6 mb-2 rounded-md" />
          <Skeleton className="h-4 w-2/3 mb-4 rounded-md" />

          {/* Button placeholder */}
          <Skeleton className="h-10 w-full rounded-md" />
        </div>
      ))}
    </div>
  );
}
