import { Button } from "@/components/ui/button";
import heroMountain from "@/assets/hero-mountain.jpg";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const onViewAllTours = () => {
    navigate("/holiday-tours");
  };

  return (
    <section className="relative h-screen flex items-start justify-center overflow-hidden pt-[10vh]">
      {/* Hero image is a real <img> so it can be prioritised for Largest Contentful Paint */}
      <img
        src={heroMountain}
        alt="Mountaineering expeditions and adventure treks in Pakistan's Karakoram mountains"
        ref={(el) => el?.setAttribute("fetchpriority", "high")}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-hero"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        {/* Main Title */}
        <div className="mb-8">
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black tracking-tight leading-tight">
            <span className="text-secondary drop-shadow-lg block">MAZANO</span>
            <span className="text-primary drop-shadow-lg block">ADVENTURES</span>
          </h1>
          <h2 className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl mt-4 sm:mt-6 text-white/90 font-semibold px-2">
            Mountaineering Service Provider in Pakistan — Expeditions, Adventures &amp; Winter Sports
          </h2>
          <p className="text-sm xs:text-base sm:text-lg mt-2 text-white/80 px-2">
            Adventure awaits, let&apos;s find it together
          </p>
        </div>

        {/* CTA Button */}
        <div className="mb-12">
          <Button
            variant="hero"
            size="hero"
            className="mb-4"
            onClick={onViewAllTours}
          >
            VIEW ALL TOURS
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
