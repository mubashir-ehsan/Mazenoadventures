import { lazy, Suspense } from "react";
import { ThemeProvider } from "@/hooks/use-theme";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefaultSEO from "@/components/DefaultSEO";
import GlobalImagePreview from "@/components/GlobalImagePreview";
import ScrollToTop from "@/components/ScrollToTop";
import Analytics from "@/components/Analytics";
import WinterOfferPopup from "@/components/WinterOfferPopup";
import Index from "./pages/Index";

const Expeditions = lazy(() => import("./pages/Expeditions"));
const ExpeditionDetail = lazy(() => import("./pages/ExpeditionDetail"));
const Trekkings = lazy(() => import("./pages/Trekkings"));
const TrekDetail = lazy(() => import("./pages/TrekDetail"));
const HolidayTours = lazy(() => import("./pages/HolidayTours"));
const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationDetail = lazy(() => import("./pages/DestinationDetail"));
const Resources = lazy(() => import("./pages/Resources"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading page">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
  </div>
);

const App = () => (
  <ThemeProvider defaultTheme="light" storageKey="mazano-ui-theme">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <DefaultSEO />
          <Analytics />
          <ScrollToTop />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <main id="main-content">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/expeditions" element={<Expeditions />} />
                <Route path="/expedition/:id" element={<ExpeditionDetail />} />
                <Route path="/trekkings" element={<Trekkings />} />
                <Route path="/trek/:id" element={<TrekDetail />} />
                <Route path="/holiday-tours" element={<HolidayTours />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/destination/:id" element={<DestinationDetail />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/contact-us" element={<ContactUs />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <GlobalImagePreview />
          <WinterOfferPopup />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
