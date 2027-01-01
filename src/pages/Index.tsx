import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import RegionsSection from "@/components/RegionsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StickyContactBar from "@/components/StickyContactBar";
import VisitorPopup from "@/components/VisitorPopup";

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <RegionsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyContactBar />
      <VisitorPopup />
    </div>
  );
};

export default Index;
