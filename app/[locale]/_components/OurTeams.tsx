import HeaderSection from "@/components/shared/HeaderSection";
import SwiperOurTeams from "./SwiperOurTeams";
import { getOurTeam } from "@/services/endpoints";
import { Suspense } from "react";
import SkeletonCards from "@/components/shared/SkeletonCards";

export default function OurTeams() {
  const data = getOurTeam();

  return (
    <section>
      <div className="min-h-screen flex flex-col items-center justify-center h-full">
        <HeaderSection />
        <Suspense fallback={<SkeletonCards />}>
          <SwiperOurTeams data={data} />
        </Suspense>
      </div>
    </section>
  );
}
