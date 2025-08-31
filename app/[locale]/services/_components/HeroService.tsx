import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

export default function HeroService({
  title,
  locale,
}: {
  title: string;
  locale: string;
}) {
  const formattedTitle = title
    .replace(/-/g, " ")
    .split(/[\s/]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  return (
    <section className="min-h-[80vh] relative flex items-center justify-start text-white px-6 md:px-16">
      <Image
        src={assets.HeroImage}
        alt="Hero background"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-[#4B2615]/70" />
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-snug flex items-center text-[#ECECEC]">
          <span
            className={`w-2 h-16 md:h-20 bg-white/50 rounded ${
              locale === "ar" ? "ml-4" : "mr-4"
            }`}
          ></span>
          {formattedTitle}
        </h1>
      </div>
    </section>
  );
}
