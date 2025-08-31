"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Item } from "@/types";

export default function Slider({ data }: { data: Item[] }) {
  const api = process.env.NEXT_PUBLIC_API;

  return (
    <div className="container mt-22 relative z-10">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true, el: ".custom-pagination" }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        loop={true}
        className="mySwiper"
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 sm:ml-30">
              <div className="flex flex-col gap-4 text-center md:text-left md:max-w-[50%]">
                <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  {item.title}
                </h2>
                <p className="text-sm md:text-lg text-white">
                  {item.description}
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-[#4B2615] hover:bg-gray-100 w-fit mx-auto md:mx-0"
                >
                  <Link href={"/"}>Read More</Link>
                </Button>
              </div>
              <div className="relative w-[250px] h-[250px] md:w-[350px] md:h-[350px] bg-[#4B2615] rounded-lg overflow-hidden">
                <Image
                  src={`${api}${item.image.url}`}
                  alt={"avatar"}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom arrows (stacked vertically) */}
        <div className="flex flex-col gap-3 absolute top-1/4 left-0 -translate-y-1/2 z-20">
          <button className="custom-prev ">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Custom pagination on the LEFT */}
        <div className="custom-pagination absolute bottom-15 left-6 -translate-y-1/2 flex flex-col gap-2"></div>
      </Swiper>
    </div>
  );
}
