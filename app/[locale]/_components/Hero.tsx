import React from "react";
import Image from "next/image";
import Contents from "./Contents";
import { getSections } from "@/services/endpoints";

export default async function Hero() {
  const data = await getSections();
  const api = process.env.NEXT_PUBLIC_API;

  return (
    <section className="min-h-screen  relative flex items-center justify-end text-white">
      {/* Background Image */}
      <Image
        src={`${api}${data.image.url}`}
        alt="Hero background"
        fill
        className="object-cover object-center"
        priority
      />
      {/* Overlay with #4B2615 at 68% opacity */}
      <div className=" absolute inset-0 bg-[#4B2615]/68" />
      {/* content */}
      <Contents data={data.items} />
    </section>
  );
}
