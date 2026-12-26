import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar.tsx";
import { Hero } from "./components/Hero.tsx";
import { ParadigmComparison } from "./components/ParadigmComparison.tsx";
import { ArchitectureExplorer } from "./components/ArchitectureExplorer.tsx";
import { OpenDataLedger } from "./components/OpenDataLedger.tsx";
import { RoadmapSection } from "./components/RoadmapSection.tsx";
import { SovereigntyPrinciples } from "./components/SovereigntyPrinciples.tsx";
import { ChannelsFooter } from "./components/ChannelsFooter.tsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-ink-secondary">
        {/* Fixed film grain overlay to eliminate dark gradient banding */}
        <div className="film-grain pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />

        <a
          href="#main-content"
          className="sr-only rounded-full bg-lunar px-5 py-2.5 text-sm font-bold text-[#030509] focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="relative z-[2]">
          <Hero />
          <ParadigmComparison />
          <ArchitectureExplorer />
          <OpenDataLedger />
          <RoadmapSection />
          <SovereigntyPrinciples />
        </main>

        <div className="relative z-[2]">
          <ChannelsFooter />
        </div>
      </div>
    </MotionConfig>
  );
}
