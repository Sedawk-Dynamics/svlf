import { AboutSection } from "@/components/sections/about-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InsightsCarousel } from "@/components/sections/insights-carousel";
import { TechnologySection } from "@/components/sections/technology-section";
import { WhySVLSection } from "@/components/sections/why-svl-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ApproachSection />
      <TechnologySection />
      <WhySVLSection />
      <InsightsCarousel />
      <ContactCTA />
    </>
  );
}
