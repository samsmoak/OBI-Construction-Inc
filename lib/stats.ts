import type { Stat } from "@/types";

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Years in Business" },
  { value: 4.8, suffix: "★", label: "Google Rating" },
  { value: 200, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];

export const siteConfig = {
  name: "OBI Construction Inc.",
  shortName: "OBI",
  tagline: "Building Excellence. Delivering Legacy.",
  phone: "(703) 928-6109",
  phoneRaw: "+17039286109",
  address: "General Washington Dr, Alexandria, VA 22312",
  hours: "Open 24 Hours",
  serviceAreas: [
    "Alexandria",
    "Arlington",
    "Fairfax",
    "Northern VA",
    "DC Metro",
  ],
  googleMapsQuery:
    "General+Washington+Dr,+Alexandria,+VA+22312",
  googleReviewsUrl:
    "https://www.google.com/search?q=OBI+Construction+Inc+Alexandria+VA",
} as const;
