import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import AudienceBlocks from "@/components/AudienceBlocks";
import RCMFlow from "@/components/RCMFlow";
import WhyValerion from "@/components/WhyValerion";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#f4f4f5] dark:bg-[#303841]">
      <Navbar />
      <Hero />
      <Stats />
      <AudienceBlocks />
      <RCMFlow />
      {/* <WhyValerion /> */}
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}
