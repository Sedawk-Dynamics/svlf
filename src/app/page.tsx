import { AboutSection } from "@/components/sections/about-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PartnersStrip } from "@/components/sections/partners-strip";
import { ServicesSection } from "@/components/sections/services-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { WhySVLSection } from "@/components/sections/why-svl-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PartnersStrip />
      <ServicesSection />
      <ExpertiseSection />
      <ApproachSection />
      <TechnologySection />
      <WhySVLSection />
      <ContactCTA />
    </>
  );
}
