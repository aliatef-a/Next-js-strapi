import React from "react";
import Header from "./Header";
import { getServicesPages } from "@/services/endpoints";

export default async function Navbar() {
  const pages = await getServicesPages();
  const data = pages?.data?.map((page) => page.pages);

  console.log(data);

  return (
    <div>
      <Header pages={data[0]} />
    </div>
  );
}
