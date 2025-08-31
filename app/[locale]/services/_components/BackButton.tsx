"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const t = useTranslations("ServiceContent");
  const locale = useLocale();
  const router = useRouter();
  return (
    <div
      onClick={() => router.back()}
      className={`flex items-center gap-1 text-[#4B2615] cursor-pointer my-8 ${
        locale === "ar" ? "flex-row" : ""
      }`}
    >
      {locale === "ar" ? <ChevronRight /> : <ChevronLeft />}
      <p className="font-semibold">{t("back")}</p>
    </div>
  );
}
