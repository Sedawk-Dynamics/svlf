import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PartnersStrip } from "@/components/sections/partners-strip";
import { ServicesSection } from "@/components/sections/services-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { WhySVLSection } from "@/components/sections/why-svl-section";
import { homeDescription, homeTitle } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  absoluteTitle: true,
});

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
      <FaqSection />
      <ContactCTA />
    </>
  );
}
