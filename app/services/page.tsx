import type { Metadata } from "next";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceSection } from "@/components/services/ServiceSection";
import { services } from "@/lib/services";
import { CTABanner } from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "General construction, concrete, cement, commercial, residential, and site preparation services across Northern Virginia.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      {services.map((s, i) => (
        <ServiceSection key={s.slug} service={s} index={i} />
      ))}
      <CTABanner />
    </>
  );
}
