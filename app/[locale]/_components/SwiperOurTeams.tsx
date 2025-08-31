"use client";
import TeamCard from "@/components/shared/Card";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TeamResponse } from "@/types";
import { use } from "react";

export default function SwiperOurTeams({
  data,
}: {
  data: Promise<TeamResponse>;
}) {
  const teamData = use(data);
  const api = process.env.NEXT_PUBLIC_API;

  return (
    <section className="py-8 container">
      <div className="mx-auto px-4 sm:px-6 lg:px-12 relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          speed={500}
          breakpoints={{
            // Responsive breakpoints
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
        >
          {teamData?.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex justify-center">
                <TeamCard
                  name={item.team.name}
                  bio={item.team.position}
                  imageSrc={`${api}${item?.team?.image?.url}`}
                  socialLinks={{
                    whatsapp: `https://wa.me/${item.team.whatsApp.replace(
                      /[^0-9]/g,
                      ""
                    )}`,
                    call: `tel:${item.team.call}`,
                    mail: `mailto:${item.team.email}`,
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* custom navigation */}
        <div className="hidden sm:block">
          <ChevronLeft className="swiper-button-prev !text-[#000000] absolute !left-0 !top-1/2 -translate-y-1/2 !w-9 cursor-pointer" />
          <ChevronRight className="swiper-button-next !text-[#000000] absolute !right-0 !top-1/2 -translate-y-1/2 !w-9 cursor-pointer" />
        </div>
      </div>
    </section>
  );
}
