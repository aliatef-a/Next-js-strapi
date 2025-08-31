import { SectionResponse, ServiceResponse, TeamResponse } from "@/types";

const api = process.env.NEXT_PUBLIC_API_URL;

export const getSections = async (): Promise<SectionResponse> => {
  const res = await fetch(
    `${api}/section?populate[image]=true&populate[items][populate][image]=true`,
    {
      next: {
        tags: ["section"],
      },
    }
  );
  const data = await res.json();
  return data.data as SectionResponse;
};

export const getOurTeam = async (): Promise<TeamResponse> => {
  const res = await fetch(
    `${api}/our-teams?populate[team][populate][image]=true`,
    {
      next: {
        tags: ["our-team"],
        revalidate: 60,
      },
    }
  );
  const data = await res.json();
  return data.data as TeamResponse;
};

export async function subscribe(email: string): Promise<void> {
  const response = await fetch(`${api}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: {
        email,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Subscription failed");
  }
}

export const getServicesPages = async (): Promise<ServiceResponse> => {
  const res = await fetch(`${api}/pages?populate=*`, {
    cache: "force-cache",
  });
  const data = await res.json();
  return data as ServiceResponse;
};
