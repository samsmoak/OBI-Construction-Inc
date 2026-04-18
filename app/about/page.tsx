import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { Bio } from "@/components/about/Bio";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { TeamShaun } from "@/components/about/TeamShaun";
import { Timeline } from "@/components/about/Timeline";
import { Values } from "@/components/about/Values";
import { CTABanner } from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "About",
  description:
    "OBI Construction is a premium, Alexandria-based general contractor led by Shaun. Meet the team and see a decade of construction work across Northern Virginia.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Bio />
      <WhyChooseUs />
      <TeamShaun />
      <Timeline />
      <Values />
      <CTABanner />
    </>
  );
}
