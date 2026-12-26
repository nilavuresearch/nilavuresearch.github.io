import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { useRoute, type NilavuRoute } from "./lib/router.tsx";
import { SiteHeader } from "./components/SiteHeader.tsx";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { ResearchPage } from "./pages/ResearchPage.tsx";
import { DataPage } from "./pages/DataPage.tsx";
import { RoadmapPage } from "./pages/RoadmapPage.tsx";
import { PrinciplesPage } from "./pages/PrinciplesPage.tsx";

const ROUTE_TITLES: Record<NilavuRoute, string> = {
  "/": "Nilavu — Independent AI Research Lab, India",
  "/research": "Research — Post-LLM Architectures & RLVR | Nilavu",
  "/data": "Open Data Provenance Ledger | Nilavu",
  "/roadmap": "Two-Year Roadmap & Stingray v0.1 | Nilavu",
  "/principles": "Principles & Ownership | Nilavu",
};

export default function App() {
  const route = useRoute();

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-moon-silver">
        {/* Subtle organic film grain overlay */}
        <div className="film-grain pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />

        <a
          href="#main-content"
          className="sr-only rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
        >
          Skip to main content
        </a>

        <SiteHeader route={route} />

        <main id="main-content" className="relative z-10">
          {route === "/" && <HomePage />}
          {route === "/research" && <ResearchPage />}
          {route === "/data" && <DataPage />}
          {route === "/roadmap" && <RoadmapPage />}
          {route === "/principles" && <PrinciplesPage />}
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
