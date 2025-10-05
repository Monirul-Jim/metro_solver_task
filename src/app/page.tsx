import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import NewSections from "@/components/NewSections";
import FinalSections from "@/components/FinalSections";
import { VideoHero } from "@/components/VideoHero";
import { HowItWorks } from "@/components/HowItWorks";
import { StatsSection } from "@/components/StatsSection";
import { Testimonials } from "@/components/Testimonials";
import { WorksSection } from "@/components/WorksSection";
import TopOfferBar from "@/components/TopOfferBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white">
      <TopOfferBar/>
      <HeroSection />
      <ServicesSection />
      <WorksSection />
      <WhyChooseUs/>
      <VideoHero/>
      <HowItWorks/>
      <StatsSection/>
      <Testimonials />
      <NewSections/>
      <FinalSections/>
     
    </main>
  );
}
