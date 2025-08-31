import React from "react";
import HeroService from "../_components/HeroService";
import ServiceContent from "../_components/ServiceContent";
import { getServicesPages } from "@/services/endpoints";

export async function generateStaticParams() {
  const services = await getServicesPages();
  const locales = ["en", "ar"];

  return locales.flatMap((locale) =>
    services.data
      .flatMap((service) => service.pages)
      .map((page) => ({
        serviceId: String(page.id), 
        locale, 
      }))
  );
}
export default async function page({
  params,
  
}: {
  params: { serviceId: string; locale: string };
}) {
  const { serviceId, locale } = params;
  const services = await getServicesPages();
  const servicesPage = services.data.flatMap((service) => service.pages);
  const filteredServices = servicesPage.find(
    (service) => service.id === Number(serviceId)
  );

  if (!filteredServices) {
    return <div>Service not found</div>;
  }

  return (
    <main>
      <HeroService title={filteredServices.title} locale={locale} />
      <ServiceContent data={filteredServices} />
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: { serviceId: string };
}) {
  const { serviceId } = params;
  const services = await getServicesPages();
  const servicesPage = services.data.map((service) => service.pages);

  const filteredServices = servicesPage[0].filter(
    (service) => service.id === Number(serviceId)
  );
  return {
    title: `Service | ${filteredServices[0].title}`,
    description: `${filteredServices[0].des}`,
  };
}
