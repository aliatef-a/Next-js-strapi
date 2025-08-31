"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";

export default function SwiperOurClients() {
  const locale = useLocale();
  return (
    <div className="relative">
      <div className="w-full">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          spaceBetween={30}
          slidesPerView={1}
          className="w-full"
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          speed={500}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="flex flex-col md:flex-row  gap-6 md:gap-10">
              {/* Image */}
              <div className=" mx-auto w-[200px] h-[200px] md:w-[250px] md:h-[250px] lg:w-[400px] lg:h-[300px]">
                <div className="relative w-full h-full bg-[#643F2E] rounded-lg overflow-hidden">
                  <Image
                    src={assets.Avatar}
                    alt="Client Avatar"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="py-2 flex flex-col justify-between w-full text-white gap-6 rounded-lg">
                <blockquote className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
                  &quot;With the help of the hospitable staff of Al Safar and
                  Partners, I was able to get my work done without any hassle.
                  The help I received helped me a great deal to overcome the
                  issues that I faced. I was always updated about my case and my
                  queries never went unanswered.&quot;
                </blockquote>

                {/* Author info pinned to bottom */}
                <div className="mt-auto">
                  <p className="text-base font-semibold">Mohammed Saif</p>
                  <p className="text-sm text-[#f3e6df]/80">
                    CEO, Al Safar & Partners
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="flex flex-col md:flex-row  gap-6 md:gap-10">
              {/* Image */}
              <div className=" mx-auto w-[200px] h-[200px] md:w-[250px] md:h-[250px] lg:w-[400px] lg:h-[300px]">
                <div className="relative w-full h-full bg-[#643F2E] rounded-lg overflow-hidden">
                  <Image
                    src={assets.Avatar}
                    alt="Client Avatar"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="py-2 flex flex-col justify-between w-full text-white gap-6 rounded-lg">
                <blockquote className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
                  &quot;With the help of the hospitable staff of Al Safar and
                  Partners, I was able to get my work done without any hassle.
                  The help I received helped me a great deal to overcome the
                  issues that I faced. I was always updated about my case and my
                  queries never went unanswered.&quot;
                </blockquote>

                {/* Author info pinned to bottom */}
                <div className="mt-auto">
                  <p className="text-base font-semibold">Mohammed Saif</p>
                  <p className="text-sm text-[#f3e6df]/80">
                    CEO, Al Safar & Partners
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
        </Swiper>
      </div>
      {/* Custom Navigation Buttons */}
      <div
        className={`absolute hidden md:flex -bottom-14   gap-5 ${
          locale === "ar" ? "flex-row-reverse left-0" : "flex-row right-0"
        }`}
      >
        <button className="custom-prev p-3 rounded-full bg-white/10 hover:bg-white/20 transition">
          <ArrowLeft strokeWidth={1} className="w-6 h-6 text-white" />
        </button>
        <button className="custom-next p-3 rounded-full bg-white hover:bg-white/70 transition">
          <ArrowRight strokeWidth={1} className="w-6 h-6 !text-[#4B2615]" />
        </button>
      </div>
    </div>
  );
}
