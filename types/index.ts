export type ServiceCategory =
  | "general"
  | "concrete"
  | "cement"
  | "commercial"
  | "residential"
  | "excavation";

export interface Service {
  slug: ServiceCategory;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  image: string;
}

export type ProjectCategory = "Commercial" | "Residential" | "Concrete";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  summary: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  role?: string;
  rating: 3 | 4 | 5;
  timeAgo: string;
  body: string;
  real: boolean;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}
