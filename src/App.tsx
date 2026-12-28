import { lazy, Suspense, useEffect } from "react";
import { useRoute, type NilavuRoute } from "./lib/router.tsx";
import { SiteHeader } from "./components/SiteHeader.tsx";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { HomePage } from "./pages/HomePage.tsx";

// Lazy-load secondary routes so initial load only downloads the landing page
const ResearchPage = lazy(() =>
  import("./pages/ResearchPage.tsx").then((m) => ({ default: m.ResearchPage }))
);
const DataPage = lazy(() =>
  import("./pages/DataPage.tsx").then((m) => ({ default: m.DataPage }))
);
const RoadmapPage = lazy(() =>
  import("./pages/RoadmapPage.tsx").then((m) => ({ default: m.RoadmapPage }))
);
const PrinciplesPage = lazy(() =>
  import("./pages/PrinciplesPage.tsx").then((m) => ({ default: m.PrinciplesPage }))
);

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
    <div className="relative min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-primary-deep focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
      >
        Skip to main content
      </a>

      <SiteHeader route={route} />

      <main id="main-content" className="relative z-10">
        <Suspense fallback={<div className="min-h-screen bg-background" aria-hidden="true" />}>
          {route === "/" && <HomePage />}
          {route === "/research" && <ResearchPage />}
          {route === "/data" && <DataPage />}
          {route === "/roadmap" && <RoadmapPage />}
          {route === "/principles" && <PrinciplesPage />}
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
