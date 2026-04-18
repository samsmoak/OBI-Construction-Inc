import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "general",
    title: "General Construction",
    tagline: "End-to-end build management.",
    description:
      "From permitting and pre-construction planning through final walkthrough, OBI runs your project as a single accountable line of contact. We coordinate subs, materials, inspections, and schedules so you never have to.",
    bullets: [
      "Pre-construction estimates and value engineering",
      "Permitting and inspection coordination",
      "Scheduled subcontractor management",
      "Daily site supervision led by Shaun",
    ],
    image: "/images/services/general.jpg",
  },
  {
    slug: "concrete",
    title: "Concrete Pouring & Finishing",
    tagline: "Foundations, slabs, finished surfaces.",
    description:
      "Precision concrete work for foundations, structural slabs, driveways, and architectural surfaces. Our crews specialize in clean finish work — broom, trowel, stamped, and exposed aggregate — that holds up through every Northern Virginia winter.",
    bullets: [
      "Structural foundations and footings",
      "Stamped, broom, and exposed aggregate finishes",
      "Rebar and post-tension installation",
      "Cold-weather pour protocols",
    ],
    image: "/images/services/concrete.jpg",
  },
  {
    slug: "cement",
    title: "Cement & Masonry Work",
    tagline: "Walkways, walls, curbs, repairs.",
    description:
      "Detailed masonry and cement work for curbs, retaining walls, walkways, and repairs. Our masons understand the difference between a job that looks finished and one that still looks finished ten years later.",
    bullets: [
      "Retaining walls and site structures",
      "ADA-compliant curb and walkway systems",
      "Tuckpointing and masonry restoration",
      "Decorative brick and stone detailing",
    ],
    image: "/images/services/cement.jpg",
  },
  {
    slug: "commercial",
    title: "Commercial Construction",
    tagline: "Retail, office, and tenant fit-outs.",
    description:
      "Ground-up commercial builds and interior fit-outs for retail, office, and light industrial clients across the DC metro. We deliver on tenant-improvement deadlines without compromising base-building integrity.",
    bullets: [
      "Tenant improvements and interior fit-outs",
      "Ground-up shell construction",
      "ADA and code compliance management",
      "Phased delivery to keep you operating",
    ],
    image: "/images/services/commercial.jpg",
  },
  {
    slug: "residential",
    title: "Residential Construction",
    tagline: "Custom homes, additions, renovations.",
    description:
      "Whole-home renovations, additions, and ground-up custom homes across Alexandria, Arlington, and Fairfax. We work with homeowners, architects, and designers — and we keep your house livable while we work in it.",
    bullets: [
      "Custom home construction",
      "Full-home renovations and additions",
      "Basement and kitchen/bath remodels",
      "Architect and designer collaboration",
    ],
    image: "/images/services/residential.jpg",
  },
  {
    slug: "excavation",
    title: "Site Preparation & Excavation",
    tagline: "Clearing, grading, underground utilities.",
    description:
      "The part nobody sees but every great project depends on. Our excavation crews handle clearing, grading, demolition, and underground utility runs with the surveys and soil reports to back it up.",
    bullets: [
      "Site clearing and demolition",
      "Grading and compaction",
      "Underground water, sewer, and electrical",
      "Erosion and sediment control",
    ],
    image: "/images/services/excavation.jpg",
  },
];
