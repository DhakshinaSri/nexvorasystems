import AboutHero from "@/components/about-components/AboutHero";
import ApproachSection from "@/components/about-components/ApproachSection";
import VisionMission from "@/components/about-components/VisionMission";

export default function About() {
  return (
    <div className="pt-20">
      <AboutHero />
      <ApproachSection />
      <VisionMission />
    </div>
  );
}