import { Suspense, useEffect } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { SiteFooter } from "./components/SiteFooter";
import { ClosingCard } from "./components/ClosingCard";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Services from "./pages/Services";
import Connect from "./pages/Connect";
import FamilyProtectionGap from "./pages/FamilyProtectionGap";
import MissedCallCalculator from "./pages/MissedCallCalculator";
import AICheckup from "./pages/AICheckup";
import BuzzerBlockPrivacy from "./pages/BuzzerBlockPrivacy";
import ZTanksPrivacy from "./pages/ZTanksPrivacy";
import ZTanksAppPrivacy from "./pages/ZTanksAppPrivacy";
import AkhadoSathiPrivacy from "./pages/AkhadoSathiPrivacy";
import AkhadoSathiSupport from "./pages/AkhadoSathiSupport";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";
import Playground from "./pages/Playground";
import DailyLifeNotes, { LifeNotePage } from "./pages/DailyLifeNotes";
import PayRedirect from "./pages/PayRedirect";
import ZTiles from "./pages/ZTiles";
import ZTilesThanks from "./pages/ZTilesThanks";
import OwnerStressTest from "./pages/OwnerStressTest";
import Investing from "./pages/Investing";
import Prompts from "./pages/Prompts";
import TermVsWholeLifeQuiz from "./pages/TermVsWholeLifeQuiz";
import FinalExpenseEstimator from "./pages/FinalExpenseEstimator";
import LifeInsuranceCalculator from "./pages/LifeInsuranceCalculator";
import LabelIQ from "./pages/LabelIQ";
import SongLibrary from "./pages/SongLibrary";

const Projects = lazy(() => import("./pages/Projects"));
const Tools = lazy(() => import("./pages/Tools"));
const Resources = lazy(() => import("./pages/Resources"));
const AIPrompts = lazy(() => import("./pages/AIPrompts"));
const BooksHQ = lazy(() => import("./pages/BooksHQ"));
const DigitalProductsPage = lazy(() => import("./pages/DigitalProductsPage"));
const HarryPotter = lazy(() => import("./pages/HarryPotter"));
const PokemonDex = lazy(() => import("./pages/PokemonDex"));
const Lab = lazy(() => import("./pages/Lab"));
const KDPCopilot = lazy(() => import("./pages/KDPCopilot"));
const RothIRAGame = lazy(() => import("./pages/RothIRAGame"));
const AiSongs = lazy(() => import("./pages/projects/AiSongs"));

function PageFallback() {
  return (
    <div className="hero-warm min-h-[50vh]" role="status" aria-live="polite">
      <div className="home-shell py-12" aria-hidden="true">
        <div className="mx-auto mb-8 h-9 w-1/2 rounded-full bg-border" />
        <div className="grid gap-5 md:grid-cols-3">{[1,2,3].map(i => <div key={i} className="bubble space-y-4 p-6"><div className="h-28 rounded-xl bg-muted" /><div className="h-5 w-2/3 rounded bg-border" /><div className="h-3 rounded bg-muted" /></div>)}</div>
      </div><span className="sr-only">Loading</span>
    </div>
  );
}

const HEAD_SELECTORS = [
  'meta[name="description"]',
  'meta[name="robots"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[property="og:image"]',
  'meta[property="og:type"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
  'meta[name="twitter:image"]',
  'meta[name="twitter:card"]',
  'link[rel="canonical"]',
];

/** Helmet leaves the homepage tags from index.html in place. Drop those copies once the page tags exist. */
function HeadTagCleanup() {
  const { pathname } = useLocation();
  useEffect(() => {
    const id = window.setTimeout(() => {
      for (const sel of HEAD_SELECTORS) {
        const nodes = [...document.head.querySelectorAll(sel)];
        if (!nodes.some((n) => n.hasAttribute("data-rh"))) continue;
        nodes.filter((n) => !n.hasAttribute("data-rh")).forEach((n) => n.remove());
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <HeadTagCleanup />
        <Routes>
          <Route path="/kdp-copilot" element={<Suspense fallback={<PageFallback />}><KDPCopilot /><ClosingCard /><SiteFooter /></Suspense>} />
          <Route path="/z-tiles" element={<ZTiles />} />
          <Route path="/z-tiles/thanks" element={<ZTilesThanks />} />
          <Route path="/speed" element={<PayRedirect slug="speed-to-lead" />} />
          <Route path="/pay/:slug" element={<PayRedirect />} />
          <Route
            path="*"
            element={
              <AppLayout>
                <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/investing" element={<Investing />} />
                  <Route path="/resources/investing" element={<Navigate to="/investing" replace />} />
                  <Route path="/lab" element={<Lab />} />
                  <Route path="/digital-products" element={<DigitalProductsPage />} />
                  <Route path="/tools" element={<Tools />} />
                  <Route path="/books" element={<BooksHQ />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/ai-songs" element={<AiSongs />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/ai-prompts" element={<AIPrompts />} />
                  <Route path="/life-notes" element={<Navigate to="/lifenotes" replace />} />
                  
                  <Route path="/services" element={<Services />} />
                  <Route path="/connect" element={<Connect />} />
                  <Route path="/prompts" element={<Prompts />} />
                  <Route path="/harry-potter" element={<HarryPotter />} />
                  <Route path="/pokedex" element={<PokemonDex />} />
                  
                  <Route path="/resources/label-iq" element={<LabelIQ />} />
                  <Route path="/family-protection-gap" element={<FamilyProtectionGap />} />
                  <Route path="/roth-ira-game" element={<RothIRAGame />} />
                  <Route path="/resources/life-insurance-calculator" element={<LifeInsuranceCalculator />} />
                  <Route path="/resources/final-expense-estimator" element={<FinalExpenseEstimator />} />
                  <Route path="/resources/term-vs-whole-life-quiz" element={<TermVsWholeLifeQuiz />} />
                  <Route path="/missed-call-calculator" element={<MissedCallCalculator />} />
                  <Route path="/calculator" element={<Navigate to="/missed-call-calculator" replace />} />
                  <Route path="/owner-stress-test" element={<OwnerStressTest />} />
                  <Route path="/ai-checkup" element={<AICheckup />} />
                  <Route path="/music" element={<SongLibrary />} />
                  <Route path="/resources/song-library" element={<Navigate to="/music" replace />} />
                  <Route path="/resources/ai-news-songs" element={<Navigate to="/music" replace />} />
                  <Route path="/buzzerblock-privacy" element={<BuzzerBlockPrivacy />} />
                  <Route path="/z-tanks-privacy" element={<ZTanksPrivacy />} />
                  <Route path="/z-tanks-app-privacy" element={<ZTanksAppPrivacy />} />
                  <Route path="/akhado-sathi-privacy" element={<AkhadoSathiPrivacy />} />
                  <Route path="/akhado-sathi-support" element={<AkhadoSathiSupport />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/support" element={<Support />} />
                  <Route path="/playground" element={<Playground />} />
                  <Route path="/lifenotes" element={<DailyLifeNotes />} />
                  <Route path="/lifenotes/:noteId" element={<LifeNotePage />} />
                  <Route path="/label-iq" element={<Navigate to="/resources/label-iq" replace />} />
                  <Route path="/archive" element={<Navigate to="/lifenotes" replace />} />
                  <Route path="/projects/pokedex" element={<Navigate to="/pokedex" replace />} />
                  <Route path="/projects/harry-potter-world" element={<Navigate to="/harry-potter" replace />} />
                  <Route path="/z-letter" element={<Navigate to="/#z-letter" replace />} />
                  <Route path="/newsletter" element={<Navigate to="/#z-letter" replace />} />
                  <Route path="/the-z-letter" element={<Navigate to="/#z-letter" replace />} />
                  <Route path="/thezletter" element={<Navigate to="/#z-letter" replace />} />
                  <Route path="/start" element={<Navigate to="/#start" replace />} />
                  <Route path="/start-here" element={<Navigate to="/#start" replace />} />
                  <Route path="/apps" element={<Navigate to="/#apps" replace />} />

                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
                </Suspense>
              </AppLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
