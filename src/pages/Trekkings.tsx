import { useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import TrekkingCard from "@/components/TrekkingCard";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, RotateCcw, Footprints } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { itemListSchema } from "@/lib/structured-data";
import aroundNangaParbatMainImage from "@/assets/arround nangaparbat/np-from-latobo  nangaparbat.webp";
import k2Expedition1 from "@/assets/k2 expedition 1.webp";
import gondogoroImage from "@/assets/gondogoro-trek.webp";
import biafoImg1 from "@/assets/BIAFO GLACIER TREK img1.webp";
import wakhan1 from "@/assets/WAKHAN CORRIDOR AND CHILINJI PASS TREK/WAKHAN CORRIDOR AND CHILINJI PASS TREK 1.webp";
import rdbImg3 from "@/assets/Rakaposhi & Diran Base Camp/Rakaposhi-Wall-1 Rakaposhi & Diran Base Camp.webp";
import fmImg5 from "@/assets/Fairy Meadows Trek/fairy-meadows-trek-3.webp";
import rushLakeImg1 from "@/assets/Rush Phari Lake Trek/RUSH LAKE TREK.webp";

const allTreks = [
  {
    id: "around-nanga-parbat-trek",
    title: "Around Nanga Parbat",
    duration: "21 Days / 20 Nights",
    price: "$3,900",
    groupSize: "6-12",
    difficulty: 5,
    minAge: "18+",
    pickupLocation: "Islamabad Airport",
    tourType: "Technical Trek",
    description: "A demanding circuit of Nanga Parbat crossing the Mazeno La and other high passes, with iconic views of the Rupal Face.",
    image: aroundNangaParbatMainImage,
    bestTime: "Jun–Sep",
    elevation: "5400m",
    category: "Challenging",
  },
  {
    id: "k2-base-camp-trek",
    title: "K2 Base Camp Trek",
    duration: "22 Days / 21 Nights",
    price: "$2,450",
    groupSize: "6-12",
    difficulty: 4,
    minAge: "16+",
    pickupLocation: "Islamabad Airport",
    tourType: "Classic Trek",
    description: "The ultimate trek to the base of the world's second-highest mountain, along the mighty Baltoro Glacier to Concordia.",
    image: k2Expedition1,
    bestTime: "Jun–Sep",
    elevation: "5150m",
    category: "Popular",
  },
  {
    id: "gondogoro-la-trek",
    title: "K2 Gondogoro La Trek",
    duration: "22 Days / 21 Nights",
    price: "$2,850",
    groupSize: "6-10",
    difficulty: 5,
    minAge: "18+",
    pickupLocation: "Islamabad Airport",
    tourType: "Technical Trek",
    description: "A high-altitude traverse over Gondogoro La with breathtaking views of K2, Broad Peak and the Gasherbrums.",
    image: gondogoroImage,
    bestTime: "Jun–Sep",
    elevation: "5585m",
    category: "Challenging",
  },
  {
    id: "snow-lake-bifo-hispar-trek",
    title: "Biafo Hispar Snow Lake",
    duration: "23 Days / 22 Nights",
    price: "$3,450",
    groupSize: "6-10",
    difficulty: 5,
    minAge: "18+",
    pickupLocation: "Islamabad Airport",
    tourType: "Wilderness Trek",
    description: "One of the world's most remote treks, crossing the Biafo and Hispar glaciers and the vast Snow Lake plateau.",
    image: biafoImg1,
    bestTime: "Jun–Sep",
    elevation: "5100m",
    category: "Wilderness",
  },
  {
    id: "wakhan-corridor-trek",
    title: "Wakhan Corridor & Chilinji Pass",
    duration: "22 Days",
    price: "$2,650",
    groupSize: "6-8",
    difficulty: 3,
    minAge: "18+",
    pickupLocation: "Islamabad Airport",
    tourType: "Cultural Trek",
    description: "Ancient caravan routes through the Hindu Kush, high pastures and the 5,290m Chilinji Pass into Upper Hunza.",
    image: wakhan1,
    bestTime: "Jun–Sep",
    elevation: "5290m",
    category: "Cultural",
  },
  {
    id: "biafo-glacier-trek",
    title: "Rakaposhi & Diran Base Camp",
    duration: "11 Days / 10 Nights",
    price: "$1,950",
    groupSize: "3-8",
    difficulty: 4,
    minAge: "18+",
    pickupLocation: "Islamabad Airport",
    tourType: "Trekking",
    description: "Green meadows and glacier junctions beneath two of the Karakoram's most beautiful peaks, near Hunza.",
    image: rdbImg3,
    bestTime: "Jun–Sep",
    category: "Scenic",
  },
  {
    id: "rakaposhi-base-camp-trek",
    title: "Fairy Meadows & Nanga Parbat BC",
    duration: "10 Days",
    price: "$1,650",
    groupSize: "4-12",
    difficulty: 2,
    minAge: "12+",
    pickupLocation: "Islamabad Airport",
    tourType: "Trekking",
    description: "A short, spectacular trek to alpine meadows facing Nanga Parbat — with a thrilling jeep ride from Raikot Bridge.",
    image: fmImg5,
    bestTime: "Jun–Sep",
    elevation: "3300m",
    category: "Beginner Friendly",
  },
  {
    id: "rush-lake-trek",
    title: "Rush Phari Lake Trek",
    duration: "14 Days / 13 Nights",
    price: "$1,250",
    groupSize: "6-12",
    difficulty: 3,
    minAge: "14+",
    pickupLocation: "Gilgit Airport",
    tourType: "Trekking",
    description: "Glaciers, villages and the sparkling Rush Lake beneath Rush Peak — a perfect first Karakoram trek.",
    image: rushLakeImg1,
    bestTime: "Jun–Oct",
    elevation: "4694m",
    category: "Popular",
  },
];

const categories = ["All", "Popular", "Challenging", "Wilderness", "Cultural", "Scenic", "Beginner Friendly"];

const Trekkings = () => {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      allTreks.filter((trek) => {
        const matchesCategory = category === "All" || trek.category === category;
        const matchesQuery =
          query.trim() === "" ||
          `${trek.title} ${trek.description} ${trek.tourType}`.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [category, query],
  );

  useSEO({
    title: "Adventure Treks in Pakistan | K2 Base Camp & More | Mazano",
    description:
      "Discover guided adventure treks in Pakistan: K2 Base Camp, Fairy Meadows, Snow Lake and more. Expert local guides and full support from Mazano Adventures.",
    keywords: [
      "adventures in pakistan",
      "trekking in pakistan",
      "k2 base camp trek",
      "fairy meadows trek",
      "adventure treks pakistan",
      "mountaineering service provider in pakistan",
      "karakoram trekking",
      "guided treks pakistan",
    ],
    canonical: "/trekkings",
    jsonLd: itemListSchema(
      "Adventure Treks in Pakistan",
      "/trekkings",
      allTreks.map((trek) => ({
        name: trek.title,
        path: `/trek/${trek.id}`,
        image: trek.image,
      })),
    ),
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Walk The Wild"
        title="Trekking Adventures"
        description="Spectacular routes through the Karakoram, Himalayas and Hindu Kush — with expert local guides."
      />

      {/* Filter bar */}
      <section className="border-b border-border bg-muted/30 py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    category === cat
                      ? "bg-primary text-white shadow-mountain"
                      : "bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 lg:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search treks…"
                  className="h-11 rounded-lg pl-9"
                />
              </div>
              {(category !== "All" || query) && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => { setCategory("All"); setQuery(""); }}
                  aria-label="Reset filters"
                  className="text-primary"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow={`${filtered.length} route${filtered.length === 1 ? "" : "s"}`}
            title="Find Your Trail"
            description="From beginner-friendly meadows to the world's toughest high-altitude traverses."
          />
          {filtered.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((trek) => (
                <TrekkingCard key={trek.id} {...trek} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border py-20 text-center">
              <Footprints className="mx-auto h-10 w-10 text-muted-foreground" />
              <p className="mt-4 font-semibold">No treks match those filters.</p>
              <Button variant="link" onClick={() => { setCategory("All"); setQuery(""); }} className="mt-2 text-primary">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <CTABand
        eyebrow="Go further"
        title="A Trail Built Around You"
        description="Tell us your fitness, experience and time — we'll design the trek that fits."
        primaryLabel="Plan Your Trek"
      />
      <Footer />
    </div>
  );
};

export default Trekkings;
