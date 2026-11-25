import Navbar from "../components/layout/navbar";
import HeroSection from "../components/sections/hero/hero-section";
import MarqueeSection from "../components/sections/marquee-section/marquee-section";
import AboutSection from "../components/sections/about/about-section";
import ProblemSolutionSection from "../components/sections/problem-solution/problem-solution-section"
import VissionMissionSection from "../components/sections/vission-mission/vission-mission-section";
import uniqueValueSection from "../components/sections/unique-value/unique-value-section";
import CtaSection from "../components/sections/cta/cta-section";
import UniqueValueSection from "../components/sections/unique-value/unique-value-section";
import CoreServicesSection from "../components/sections/core-services/core-services-section";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ProblemSolutionSection />
      <VissionMissionSection />
      <UniqueValueSection />
      <CoreServicesSection />

      <CtaSection />
    </div>
  );
}