import HomeHero from "@/components/home-components/HomeHero";
import MainSection1 from "@/components/home-components/MainSection1";
import MainSection2 from "@/components/home-components/MainSection2";
import Intro from "@/components/home-components/Intro";
import AboutUs from "@/components/home-components/AboutUs";
import ServicesCarousel from "@/components/service-components/ServiceCarousel";
import ClientApproach from "@/components/service-components/ClientApproach";

export default function Home() {
  return (
    <div className="pt-10">
      <HomeHero />
      <MainSection1 />
      <MainSection2 />
      <Intro />
      <AboutUs />
      <ServicesCarousel />
      <ClientApproach />
    </div>
  );
}