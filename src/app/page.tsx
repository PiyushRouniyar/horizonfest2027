import { EventDetailsSection } from "@/components/EventDetailsSection";
import { ExternalActionProvider } from "@/components/ExternalActionContext";
import { Footer } from "@/components/Footer";
import { GamesSection } from "@/components/GamesSection";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <ExternalActionProvider>
      <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-abyss text-snow">
        <Navbar />
        <main className="w-full max-w-full flex-1 overflow-x-hidden">
          <HeroSection />
          <IntroSection />
          <GamesSection />
          <EventDetailsSection />
        </main>
        <Footer />
      </div>
    </ExternalActionProvider>
  );
}
