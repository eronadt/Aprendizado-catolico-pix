import HeroSection from "@/components/HeroSection";
import FallingRosaries from "@/components/FallingRosaries";
import ReceitasCard from "@/components/ReceitasCard";
import RezarTercoSection from "@/components/RezarTercoSection";
import VideoTutorialsSection from "@/components/VideoTutorialsSection";
import PdfRecipesSection from "@/components/PdfRecipesSection";
import BonusSection from "@/components/BonusSection";
import CertificateSection from "@/components/CertificateSection";
import FaqSection from "@/components/FaqSection";
import PaywallOverlay from "@/components/PaywallOverlay";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <FallingRosaries />
      <HeroSection />
      <ReceitasCard />
      <RezarTercoSection />
      <VideoTutorialsSection />
      <PdfRecipesSection />
      <BonusSection />
      <CertificateSection />
      <FaqSection />
      <PaywallOverlay />
    </div>
  );
};

export default Index;
