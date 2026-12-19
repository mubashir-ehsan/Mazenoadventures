import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mountain, ArrowLeft, Compass } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";

const NotFound = () => {
  const location = useLocation();

  useSEO({
    title: "Page Not Found | Mazano Adventures",
    description: "The page you are looking for does not exist. Explore Mazano Adventures expeditions and treks in Pakistan.",
    canonical: "/",
    robots: "noindex, follow",
  });

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="relative isolate flex flex-1 items-center overflow-hidden bg-gradient-sky">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="container mx-auto max-w-7xl px-4 py-24 text-center">
          <div className="mx-auto mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-mountain text-white shadow-mountain">
            <Mountain className="h-10 w-10" />
          </div>
          <p className="font-display text-8xl font-extrabold text-gradient md:text-9xl">404</p>
          <h1 className="mt-4 font-display text-2xl font-bold text-foreground md:text-4xl">
            This trail doesn't exist
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            The page you were looking for isn't here — but the mountain still is. Let's get you
            back on the right route.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button variant="mountain" size="lg" asChild className="rounded-xl px-7 font-bold">
              <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="rounded-xl px-7 font-bold">
              <Link to="/expeditions"><Compass className="mr-2 h-4 w-4" /> Explore Expeditions</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
