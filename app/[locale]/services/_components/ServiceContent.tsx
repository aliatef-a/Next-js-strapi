import { Page } from "@/types";
import React from "react";
import BackButton from "./BackButton";

export default function ServiceContent({ data }: { data: Page }) {
  return (
    <div className="container py-12">
      <BackButton />
      <div className="my-12">
        <h4 className="text-[#4B2615] text-sm sm:text-base md:text-lg font-bold leading-snug">
          {data.title}
        </h4>
        <div className="mt-4 flex items-start gap-3 border-l-4 border-gray-200 pl-4 px-4 sm:px-6 md:px-12 lg:px-20">
          <span className="w-2 h-2 mt-2 bg-[#4B2615] hidden md:block"></span>
          <div>
            <p className="text-xs sm:text-sm md:text-base text-[#1E1E1E] leading-relaxed max-w-4xl">
              {data.des}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}