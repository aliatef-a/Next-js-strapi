import { getTranslations, getLocale } from "next-intl/server";
import SwiperOurClients from "./SwiperOurClients";

export default async function OurClients() {
  const t = await getTranslations("OurClients");
  const locale = await getLocale();

  return (
    <section className="bg-[#4B2615] py-16 pb-25 px-4 sm:px-6 lg:px-12">
      <div
        className={`container min-h-[60vh] flex flex-col items-center justify-center ${
          locale === "ar" ? "lg:items-start lg:text-right" : "lg:items-start lg:text-left"
        } text-center`}
      >
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-snug">
            {t("title")}
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#f3e6df]/80">
            {t("description")}
          </p>
        </div>
        {/* Swiper */}
        <div className="mt-8 w-full self-center lg:self-stretch">
          <SwiperOurClients />
        </div>
      </div>
    </section>
  );
}