import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CareerPaths from "@/components/CareerPaths";
import ProgrammingLanguages from "@/components/ProgrammingLanguages";
import GamificationSection from "@/components/GamificationSection";
import XPProgressDemo from "@/components/XPProgressDemo";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CareerPaths />
      <ProgrammingLanguages />
      <GamificationSection />
      <XPProgressDemo />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
