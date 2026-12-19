import { Button } from "@/components/ui/button";
import heroMountain from "@/assets/hero-mountain.webp";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Compass, MapPin, ShieldCheck, Star } from "lucide-react";

const highlights = [
  { icon: MapPin, label: "Karakoram & Himalayas" },
  { icon: ShieldCheck, label: "Licensed Local Experts" },
  { icon: Star, label: "4.9 / 5 Guest Rating" },
];

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-mountain-rock">
      {/* Background image — real <img> so it can be prioritised for LCP */}
      <img
        src={heroMountain}
        alt="Mountaineering expeditions and adventure treks in Pakistan's Karakoram mountains"
        ref={(el) => el?.setAttribute("fetchpriority", "high")}
        className="absolute inset-0 h-full w-full object-cover object-center animate-drift"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(0,146,199,0.22),transparent_45%)]" />

      {/* Content */}
      <div className="relative z-10 w-full pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="max-w-4xl">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md animate-fade-up"
              style={{ animationDelay: "80ms" }}
            >
              <Compass className="h-3.5 w-3.5" />
              Pakistan's Premier Expedition Team
            </div>

            <h1
              className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white drop-shadow-2xl xs:text-6xl sm:text-7xl md:text-8xl animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              Climb Beyond
              <span className="block bg-gradient-to-r from-white via-sky-200 to-orange-300 bg-clip-text text-transparent">
                The Ordinary
              </span>
            </h1>

            <p
              className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/85 sm:text-lg md:text-xl animate-fade-up"
              style={{ animationDelay: "260ms" }}
            >
              Guided K2 expeditions, high-altitude treks and winter adventures across the
              Karakoram — led by local experts, built around your safety.
            </p>

            <div
              className="mt-8 flex flex-col gap-3 sm:flex-row animate-fade-up"
              style={{ animationDelay: "360ms" }}
            >
              <Button
                variant="mountain"
                size="lg"
                className="h-12 rounded-xl px-7 text-base font-bold shadow-mountain"
                onClick={() => navigate("/holiday-tours")}
              >
                View All Tours
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                asChild
                className="h-13 rounded-xl border border-white/30 bg-white/10 px-7 text-base font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
              >
                <a href="/expeditions">Explore Expeditions</a>
              </Button>
            </div>

            {/* Trust chips */}
            <div
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 animate-fade-up"
              style={{ animationDelay: "460ms" }}
            >
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/80">
                  <Icon className="h-4 w-4 text-orange-300" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 md:flex">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll to explore</span>
        <span className="h-10 w-6 rounded-full border border-white/40 p-1">
          <span className="mx-auto block h-2 w-1 rounded-full bg-white/80 animate-float" />
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
