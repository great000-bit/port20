import { Suspense, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ThemeProvider } from "./context/ThemeContext";
import ScrollToTop from "./components/ScrollToTop";
import VisitNotifier from "./components/VisitNotifier";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const Index = lazy(() => import("./pages/Index"));
const Graphics = lazy(() => import("./pages/Graphics"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const UiUx = lazy(() => import("./pages/UiUx"));
const UiUxProject = lazy(() => import("./pages/UiUxProject"));
const Motion = lazy(() => import("./pages/Motion"));
const SocialMedia = lazy(() => import("./pages/SocialMedia"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const CvRedirect = () => {
  useEffect(() => {
    window.location.replace("/documents/great-emman-wori-cv.pdf");
  }, []);

  return null;
};

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out-quad",
      once: true,
      offset: 60,
      delay: 0,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <HelmetProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Analytics />
            <SpeedInsights />
            <Sonner />
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <ScrollToTop />
              <VisitNotifier />
              <Suspense fallback={
                <div role="status" aria-label="Loading content" style={{
                  position: "fixed", inset: 0, background: "#000",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <div style={{ width: 32, height: 32, border: "2px solid #5f6b1f", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                  <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/graphics" element={<Graphics />} />
                  <Route path="/uiux" element={<UiUx />} />
                  <Route path="/uiux/:slug" element={<UiUxProject />} />
                  <Route path="/motion" element={<Motion />} />
                  <Route path="/social-media" element={<SocialMedia />} />
                  <Route path="/work/:slug" element={<CaseStudy />} />
                  <Route path="/cv" element={<CvRedirect />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default App;
