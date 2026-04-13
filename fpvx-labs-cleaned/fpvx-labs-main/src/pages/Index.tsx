import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ExecutorsSection from "@/components/ExecutorsSection";
import ScriptsSection from "@/components/ScriptsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <FeaturesSection />
    <ExecutorsSection />
    <ScriptsSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
