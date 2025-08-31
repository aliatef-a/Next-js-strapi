type Image = {
  id: number;
  name: string;
  caption: string | null;
  url: string;
};

export type Item = {
  id: number;
  title: string;
  description: string;
  image: Image;
};

export type SectionResponse = {
  id: number;
  documentId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  image: Image;
  items: Item[];
};

export type Team = {
  id: number;
  name: string;
  position: string;
  whatsApp: string;
  email: string;
  call: string;
  image?: Image;
};

export type TeamGroup = {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  team: Team;
};
export type TeamResponse = TeamGroup[];

export interface Page {
  id: number;
  title: string;
  des: string;
}

export interface Service {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  pages: Page[];
}

export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ServiceResponse {
  data: Service[];
}
