import { getTranslations } from "next-intl/server";
import Hero from "./_components/Hero";
import OurClients from "./_components/OurClients";
import OurTeams from "./_components/OurTeams";

export default async function Home() {
  return (
    <main>
      <Hero />
      <section id="our-teams" className="scroll-m-20">
        <OurTeams />
      </section>
      <section id="our-clients" className="scroll-m-20">
        <OurClients />
      </section>
    </main>
  );
}

export async function generateMetadata() {
  const t = await getTranslations();
  return {
    title: t("Meta.home.title"),
    description: t("Meta.home.description"),
    keywords: t("Meta.home.keywords"),
  };
}
