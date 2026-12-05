import { FaqSection } from "@/components/FaqSection";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HeroAboutStage } from "@/components/HeroAboutStage";
import { LocationsSection } from "@/components/LocationsSection";
import { Navbar } from "@/components/Navbar";
import { ProceduresSection } from "@/components/ProceduresSection";
import { ScrollDirector } from "@/components/ScrollDirector";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { VipBannerSection } from "@/components/VipBannerSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-espresso">
      <SmoothScrollProvider />
      <ScrollDirector />
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <HeroAboutStage />
        <ProceduresSection />
        <VipBannerSection />
        <LocationsSection />
        <FaqSection />
        <FinalCtaFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
