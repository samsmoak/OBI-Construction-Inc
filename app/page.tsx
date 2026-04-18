import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { StatsTicker } from "@/components/shared/StatsTicker";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ReviewsTeaser } from "@/components/home/ReviewsTeaser";
import { CTABanner } from "@/components/shared/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <StatsTicker />
      <AboutTeaser />
      <ServicesPreview />
      <FeaturedProjects />
      <ReviewsTeaser />
      <CTABanner />
    </>
  );
}
