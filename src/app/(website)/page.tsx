import type { Metadata } from "next";

import { AboutSection } from "@/components/home/about-section";
import { AccelerateCta } from "@/components/home/accelerate-cta";
import { AiInnovation } from "@/components/home/ai-innovation";
import { CaseStudies } from "@/components/home/case-studies";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { Industries } from "@/components/home/industries";
import { InsightsSection } from "@/components/home/insights-section";
import { Introduction } from "@/components/home/introduction";
import { LetsTalk } from "@/components/home/lets-talk";
import { ServicesSection } from "@/components/home/services-section";
import { TalentSection } from "@/components/home/talent-section";
import { TechnologyStack } from "@/components/home/technology-stack";
import { TryGoneDifference } from "@/components/home/trygone-difference";
import { pageKeywords } from "@/config/seo";
import { features, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: `${siteConfig.name} - ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  keywords: pageKeywords.home,
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <Introduction />
      <ServicesSection />
      <AccelerateCta />
      <TryGoneDifference />
      <CaseStudies />
      <AiInnovation />
      <Industries />
      <TechnologyStack />
      <TalentSection />
      <AboutSection />
      {features.insights && <InsightsSection />}
      <LetsTalk />
    </>
  );
}
