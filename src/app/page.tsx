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
      <div
        id="brand-intro"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-cream opacity-0 motion-reduce:hidden"
      >
        <span className="font-serif text-7xl font-medium tracking-tight text-espresso">JC</span>
      </div>
      {/* Start before hydration so the intro never appears over an already visible page. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(() => {
            if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            try {
              if (sessionStorage.getItem('jc-intro')) return;
              sessionStorage.setItem('jc-intro', '1');
            } catch { return; }
            const intro = document.getElementById('brand-intro');
            intro.animate([{ opacity: 1 }, { opacity: 1, offset: 0.48 }, { opacity: 0 }], 760);
            intro.firstElementChild.animate(
              [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 330, easing: 'ease-out' }
            );
          })();`,
        }}
      />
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
