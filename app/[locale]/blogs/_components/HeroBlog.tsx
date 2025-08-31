import { assets } from "@/assets/assets";
import Image from "next/image";

export default function HeroBlog() {
  const title = "Our Blog";

  return (
    <section className="min-h-[80vh] relative flex items-center justify-start text-white px-6 md:px-16">
      {/* Background Image */}
      <Image
        src={assets.HeroImage}
        alt="Blog hero background"
        fill
        className="object-cover object-center"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#4B2615]/70" />

      {/* Title */}
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-snug flex items-center text-[#ECECEC]">
          {/* Big border/line before the title */}
          <span className="w-2 h-16 md:h-20 bg-white/50 rounded mr-4"></span>
          {title}
        </h1>
      </div>
    </section>
  );
}
