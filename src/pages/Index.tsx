import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBand from "@/components/TrustBand";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TechShowcase from "@/components/TechShowcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import OnlineBookingPromo from "@/components/OnlineBookingPromo";
import AIHealthSection from "@/components/AIHealthSection";
import FeaturedDoctors from "@/components/FeaturedDoctors";
import DoctorReels from "@/components/DoctorReels";
import SehatProgramBanner from "@/components/SehatProgramBanner";
import InsurancePartners from "@/components/InsurancePartners";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
  <HeroSection />
  <TrustBand />

  <div className="border-b border-border/40">
    <AboutSection />
  </div>

  <div className="border-b border-border/40">
    <ServicesSection />
  </div>

  <OnlineBookingPromo />
  <AIHealthSection />

  <div className="border-b border-border/40">
    <FeaturedDoctors />
  </div>

  <DoctorReels />
  <SehatProgramBanner />

  <div className="border-b border-border/40">
    <TechShowcase />
  </div>

  <WhyChooseUs />
  <InsurancePartners />
  <TestimonialsSection />
        <ContactSection />
        </main>
      <Footer />
    </div>
  );
};

export default Index;
