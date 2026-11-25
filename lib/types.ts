export interface Doctor {
  _id: string;
  name: string;
  role: string;
  speciality?: string;
  qualification?: string;
  experienceYears?: number;
  consultationFee?: number;
  slug: string;
  bio?: string;
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  durationMinutes?: number;
  price?: number;
  slug: string;
}

export interface Post {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt: string;
  author?: string;
  slug: string;
  body?: Array<{
    _type: "block";
    _key: string;
    style?: string;
    children?: Array<{ _type: "span"; _key: string; text: string }>;
  }>;
}
