import ServicesCarousel from "@/components/service-components/ServiceCarousel";
import ProcessSection from "@/components/service-components/ProcessSection";
import WhyChooseUs from "@/components/service-components/WhyChooseUs";
import OurWork from "@/components/service-components/OurWork";
import ClientApproach from "@/components/service-components/ClientApproach";

export default function Service() {
  return (
    <div className="pt-16">
      <ServicesCarousel />
      <ProcessSection />
      <WhyChooseUs />
      <OurWork />
      <ClientApproach />
    </div>
  );
}