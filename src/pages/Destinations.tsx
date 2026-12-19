import { useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import Reveal from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mountain, ArrowUpRight, CalendarDays } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { itemListSchema } from "@/lib/structured-data";
import { destinations } from "@/lib/destinations";
import { Link } from "react-router-dom";

const tabs = ["All", "Mountain", "Northern", "Cultural"] as const;

const Destinations = () => {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");

  const visible = useMemo(
    () => (tab === "All" ? destinations : destinations.filter((d) => d.category === tab)),
    [tab],
  );

  useSEO({
    title: "Mountain Destinations in Pakistan | Mazano Adventures",
    description:
      "Explore K2, Hunza Valley, Fairy Meadows, Skardu and Deosai in Pakistan. Travel guides, winter sports and mountaineering adventures by Mazano Adventures.",
    keywords: [
      "destinations in pakistan",
      "hunza valley pakistan",
      "fairy meadows pakistan",
      "skardu deosai",
      "mountaineering service provider in pakistan",
      "winter sports pakistan",
      "adventures in pakistan",
    ],
    canonical: "/destinations",
    jsonLd: itemListSchema(
      "Mountain & Travel Destinations in Pakistan",
      "/destinations",
      destinations.map((destination) => ({
        name: destination.title,
        path: `/destination/${destination.id}`,
        image: destination.image,
      })),
    ),
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Explore Pakistan"
        title="Destinations"
        description="From the world's highest peaks to ancient heritage — discover the places that make Pakistan extraordinary."
      />

      {/* Category tabs */}
      <section className="border-b border-border bg-muted/30 py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {tabs.map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  tab === item
                    ? "bg-primary text-white shadow-mountain"
                    : "bg-card text-foreground hover:bg-muted"
                }`}
              >
                {item === "Mountain" ? "Mountain Peaks" : item === "Northern" ? "Northern Pakistan" : item === "Cultural" ? "Culture & Heritage" : "All Destinations"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow={`${visible.length} destinations`}
            title="Places Worth The Journey"
            description="Every destination comes with local insight and a team ready to get you there safely."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((destination, index) => (
              <Reveal key={destination.id} delay={(index % 3) * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card card-lift hover:border-primary/40">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="img-overlay absolute inset-0" />
                    <Badge className="absolute left-4 top-4 border-0 bg-primary/95 text-white">
                      {destination.category}
                    </Badge>
                    {destination.elevation && (
                      <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-md">
                        <Mountain className="h-3.5 w-3.5" /> {destination.elevation}
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-display text-lg font-bold text-white drop-shadow-lg">
                        {destination.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                      {(destination.region || destination.location) && (
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-primary" />
                          {destination.region || destination.location}
                        </span>
                      )}
                      {destination.bestTime && (
                        <span className="flex items-center gap-1.5">
                          <CalendarDays className="h-4 w-4 text-primary" />
                          Best: {destination.bestTime}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {destination.description}
                    </p>
                    <Link
                      to={`/destination/${destination.id}`}
                      className="mt-5 inline-flex items-center gap-1 self-start text-sm font-bold text-primary"
                    >
                      Explore destination <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Go deeper"
        title="Discover It With A Local Expert"
        description="Our guides know every trail, village and viewpoint. Let us show you the real Pakistan."
        primaryLabel="Talk To A Guide"
      />
      <Footer />
    </div>
  );
};

export default Destinations;
