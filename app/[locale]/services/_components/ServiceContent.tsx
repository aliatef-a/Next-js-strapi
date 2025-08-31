"use client";
import { Page } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React from "react";

export default function ServiceContent({ data }: { data: Page }) {
  const t = useTranslations("ServiceContent");
  const locale = useLocale();
  const router = useRouter();

  return (
    <div className="container py-12">
      {/* back button */}
      <div
        onClick={() => router.back()}
        className={`flex items-center gap-1 text-[#4B2615] cursor-pointer my-8 ${
          locale === "ar" ? "flex-row" : ""
        }`}
      >
        {locale === "ar" ? <ChevronRight /> : <ChevronLeft />}
        <p className="font-semibold">{t("back")}</p>
      </div>

      {/* service content */}
      <div className="my-12">
        {/* Title */}
        <h4 className="text-[#4B2615] text-sm sm:text-base md:text-lg font-bold leading-snug">
          {data.title}
        </h4>

        {/* Content Box */}
        <div className="mt-4 flex items-start gap-3 border-l-4 border-gray-200 pl-4 px-4 sm:px-6 md:px-12 lg:px-20">
          {/* Small square bullet */}
          <span className="w-2 h-2 mt-2 bg-[#4B2615] hidden md:block"></span>

          {/* Text with left border */}
          <div className="">
            <p className="text-xs sm:text-sm md:text-base text-[#1E1E1E] leading-relaxed max-w-4xl">
              {data.des}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
