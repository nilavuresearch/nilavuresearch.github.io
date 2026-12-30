import { lazy, Suspense, useEffect } from "react";
import { useRoute, type NilavuRoute } from "./lib/router.tsx";
import { SiteHeader } from "./components/SiteHeader.tsx";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { HomePage } from "./pages/HomePage.tsx";

const loadResearch = () => import("./pages/ResearchPage.tsx").then((m) => ({ default: m.ResearchPage }));
const loadModels = () => import("./pages/ModelsPage.tsx").then((m) => ({ default: m.ModelsPage }));
const loadProofSpace = () => import("./pages/ProofSpacePage.tsx").then((m) => ({ default: m.ProofSpacePage }));
const loadData = () => import("./pages/DataPage.tsx").then((m) => ({ default: m.DataPage }));
const loadSafety = () => import("./pages/SafetyPage.tsx").then((m) => ({ default: m.SafetyPage }));
const loadNotes = () => import("./pages/NotesPage.tsx").then((m) => ({ default: m.NotesPage }));
const loadAbout = () => import("./pages/AboutPage.tsx").then((m) => ({ default: m.AboutPage }));
const loadPrinciples = () => import("./pages/PrinciplesPage.tsx").then((m) => ({ default: m.PrinciplesPage }));

// Lazy-load secondary routes so initial load stays ultra-fast
const ResearchPage = lazy(loadResearch);
const ModelsPage = lazy(loadModels);
const ProofSpacePage = lazy(loadProofSpace);
const DataPage = lazy(loadData);
const SafetyPage = lazy(loadSafety);
const NotesPage = lazy(loadNotes);
const AboutPage = lazy(loadAbout);
const PrinciplesPage = lazy(loadPrinciples);

const ROUTE_TITLES: Record<NilavuRoute, string> = {
  "/": "Nilavu — Independent AI Research Lab, India",
  "/research": "Research — Post-LLM Architectures & RLVR | Nilavu",
  "/models": "Models & Systems — Stingray v0.1 | Nilavu",
  "/proofspace": "ProofSpace — Verifiable Reasoning Canvas | Nilavu",
  "/data": "Open Data Provenance Ledger | Nilavu",
  "/safety": "Verification & Responsible Science | Nilavu",
  "/notes": "Research Notes & Essays | Nilavu",
  "/about": "About Nilavu — Independent AI Research Lab, India",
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

  // Warm lazy route chunks when browser is idle so nav transitions are instant
  useEffect(() => {
    const warm = () => {
      void Promise.all([
        loadResearch(),
        loadModels(),
        loadProofSpace(),
        loadData(),
        loadSafety(),
        loadNotes(),
        loadAbout(),
        loadPrinciples(),
      ]);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(warm, { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(warm, 1200);
    return () => window.clearTimeout(t);
  }, []);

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
          {route === "/models" && <ModelsPage />}
          {route === "/proofspace" && <ProofSpacePage />}
          {route === "/data" && <DataPage />}
          {route === "/safety" && <SafetyPage />}
          {route === "/notes" && <NotesPage />}
          {route === "/about" && <AboutPage />}
          {route === "/principles" && <PrinciplesPage />}
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
