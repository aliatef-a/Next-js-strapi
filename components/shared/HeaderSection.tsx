import React from "react";
import { getTranslations } from "next-intl/server";

export default async function HeaderSection() {
  const t = await getTranslations("HeaderSection");

  return (
    <div className={`container mx-auto px-4 py-12 text-center`}>
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-GrayPrimary mb-4">
        {t("title")}
      </h3>
      <p className="text-sm sm:text-xl md:text-lg text-[#1E1E1E] max-w-4xl mx-auto leading-relaxed">
        {t("description")}
      </p>
    </div>
  );
}
