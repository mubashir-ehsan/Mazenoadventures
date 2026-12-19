import { useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ExpeditionCard from "@/components/ExpeditionCard";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, RotateCcw, Mountain } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { itemListSchema } from "@/lib/structured-data";
import { expeditions as expeditionData } from "@/lib/expeditions";

const ratings: Record<string, { rating: number; reviews: number }> = {
  "k2-expedition": { rating: 4.9, reviews: 86 },
  "broad-peak-expedition": { rating: 4.8, reviews: 62 },
  "nanga-parbat-expedition": { rating: 4.7, reviews: 41 },
  "gasherbrum-i-expedition": { rating: 4.8, reviews: 73 },
  "gasherbrum-ii-expedition": { rating: 4.6, reviews: 91 },
};

const Expeditions = () => {
  const [height, setHeight] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [duration, setDuration] = useState("all");
  const [query, setQuery] = useState("");

  const expeditions = useMemo(
    () => expeditionData.slice(0, 5).map((item) => ({ ...item, ...(ratings[item.id] ?? {}) })),
    [],
  );

  const filtered = useMemo(() => {
    return expeditions.filter((item) => {
      const elevation = parseInt(item.elevation, 10);
      const days = parseInt(item.duration, 10);
      const matchesHeight =
        height === "all" ||
        (height === "8000+" && elevation >= 8000) ||
        (height === "7000+" && elevation >= 7000 && elevation < 8000);
      const matchesDifficulty =
        difficulty === "all" || String(item.difficulty) === difficulty;
      const matchesDuration =
        duration === "all" ||
        (duration === "30-40" && days >= 30 && days <= 40) ||
        (duration === "40-50" && days > 40 && days <= 50) ||
        (duration === "50+" && days > 50);
      const matchesQuery =
        query.trim() === "" ||
        `${item.title} ${item.peak} ${item.description}`.toLowerCase().includes(query.toLowerCase());
      return matchesHeight && matchesDifficulty && matchesDuration && matchesQuery;
    });
  }, [expeditions, height, difficulty, duration, query]);

  const reset = () => {
    setHeight("all");
    setDifficulty("all");
    setDuration("all");
    setQuery("");
  };

  const hasFilters = height !== "all" || difficulty !== "all" || duration !== "all" || query !== "";

  useSEO({
    title: "8000m Expeditions in Pakistan | Mountaineering | Mazano Adventures",
    description:
      "Guided K2, Broad Peak, Nanga Parbat and Gasherbrum expeditions in Pakistan. Expert Sherpas, full logistics and mountaineering support from Mazano Adventures.",
    keywords: [
      "expeditions in pakistan",
      "k2 expedition pakistan",
      "mountaineering service provider in pakistan",
      "8000m peaks pakistan",
      "broad peak expedition",
      "nanga parbat expedition",
      "gasherbrum expedition",
      "guided mountaineering pakistan",
    ],
    canonical: "/expeditions",
    jsonLd: itemListSchema(
      "Mountaineering Expeditions in Pakistan",
      "/expeditions",
      expeditions.map((expedition) => ({
        name: expedition.title,
        path: `/expedition/${expedition.id}`,
        image: expedition.image,
      })),
    ),
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="High-Altitude Mountaineering"
        title="Expeditions"
        description="Eight-thousanders, expert guides, and every detail handled. Choose your summit."
      />

      {/* Filter bar */}
      <section className="border-b border-border bg-muted/30 py-10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold">Find Your Expedition</h2>
              {hasFilters && (
                <Button variant="ghost" size="sm" onClick={reset} className="text-primary">
                  <RotateCcw className="mr-2 h-4 w-4" /> Reset filters
                </Button>
              )}
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Peak Height</label>
                <Select value={height} onValueChange={setHeight}>
                  <SelectTrigger className="h-11 rounded-lg"><SelectValue placeholder="All heights" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All heights</SelectItem>
                    <SelectItem value="8000+">8000m+</SelectItem>
                    <SelectItem value="7000+">7000–7999m</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Difficulty</label>
                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger className="h-11 rounded-lg"><SelectValue placeholder="Any level" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any level</SelectItem>
                    <SelectItem value="3">Moderate</SelectItem>
                    <SelectItem value="4">Challenging</SelectItem>
                    <SelectItem value="5">Extreme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Duration</label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger className="h-11 rounded-lg"><SelectValue placeholder="Any duration" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any duration</SelectItem>
                    <SelectItem value="30-40">30–40 days</SelectItem>
                    <SelectItem value="40-50">41–50 days</SelectItem>
                    <SelectItem value="50+">50+ days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search expeditions…"
                    className="h-11 rounded-lg pl-9"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow={`${filtered.length} expedition${filtered.length === 1 ? "" : "s"}`}
            title="The Eight-Thousanders"
            description="Every expedition includes permits, logistics, expert guides and a safety-first plan."
          />
          {filtered.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((expedition) => (
                <ExpeditionCard key={expedition.id} {...expedition} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border py-20 text-center">
              <Mountain className="mx-auto h-10 w-10 text-muted-foreground" />
              <p className="mt-4 font-semibold">No expeditions match those filters.</p>
              <Button variant="link" onClick={reset} className="mt-2 text-primary">Clear filters</Button>
            </div>
          )}
        </div>
      </section>

      <CTABand
        eyebrow="Not sure which peak?"
        title="Let's Find Your Mountain"
        description="Tell us your experience and goals — we'll match you with the right expedition."
        primaryLabel="Ask an Expert"
      />
      <Footer />
    </div>
  );
};

export default Expeditions;
