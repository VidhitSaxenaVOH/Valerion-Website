// import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import AudienceBlocks from "@/components/AudienceBlocks";
import BuyerPersonas from "@/components/BuyerPersonas";
import RCMFlow from "@/components/RCMFlow";
// import RCMFlowVariants from "@/components/RCMFlowVariants";
import WhyValerion from "@/components/WhyValerion";
import ServiceModels from "@/components/ServiceModels";
import EngagementModels from "@/components/EngagementModels";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
// import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white dark:bg-[#303841]">
      {/* <Navbar /> */}
      <Hero />
      <Stats />
      <AudienceBlocks />
      <ServiceModels />
      <EngagementModels />
      <RCMFlow />
      {/* <RCMFlowVariants /> */}
      <BuyerPersonas />
      <WhyValerion />
      <Testimonials />
      <FAQ />
      <CTABanner />
      {/* <Footer /> */}
    </main>
  );
}
