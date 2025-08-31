import React from "react";
import HeroService from "../_components/HeroService";
import ServiceContent from "../_components/ServiceContent";
import { ServiceResponse } from "@/types";
import { getServicesPages } from "@/services/endpoints";

export const generateStaticParams = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/pages?populate=*`
  );
  const data: ServiceResponse = await res.json();

  return data.data.map((service) => ({
    serviceId: service.pages[0].id,
  }));
};

export default async function page({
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

  return (
    <main>
      <HeroService title={filteredServices[0].title} />
      {/* service */}
      <ServiceContent data={filteredServices[0]} />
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
