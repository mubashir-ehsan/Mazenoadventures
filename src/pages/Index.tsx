import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedExpeditions from "@/components/FeaturedExpeditions";
import WhyBookWithUs from "@/components/WhyBookWithUs";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import StatsBar from "@/components/StatsBar";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import WinterOfferSection from "@/components/WinterOfferSection";
import Reveal from "@/components/Reveal";
import { useSEO } from "@/hooks/use-seo";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { faqs } from "@/lib/faqs";
import { faqPageSchema } from "@/lib/structured-data";
import {
  Mountain,
  Footprints,
  Plane,
  Map,
  Snowflake,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  Users,
  Award,
  CalendarDays,
} from "lucide-react";
import shimshalCover from "@/assets/shimshal/Shimshal-Autumn-Forest-CMP.webp";
import hunzaCover1 from "@/assets/hunza peaks/hunza pik.webp";
import latobahCover from "@/assets/latbo/latbo 1.webp";

const categories = [
  {
    icon: Mountain,
    title: "Expeditions",
    description: "8000m summits with elite local guides and full logistics.",
    to: "/expeditions",
    accent: "from-sky-500/20 to-blue-600/5",
  },
  {
    icon: Footprints,
    title: "Trekkings",
    description: "Iconic routes through the Karakoram, Himalaya and Hindu Kush.",
    to: "/trekkings",
    accent: "from-emerald-500/20 to-teal-600/5",
  },
  {
    icon: Plane,
    title: "Holiday Tours",
    description: "Culture, wilderness and winter escapes across Pakistan.",
    to: "/holiday-tours",
    accent: "from-orange-500/20 to-amber-600/5",
  },
  {
    icon: Map,
    title: "Destinations",
    description: "Valleys, peaks and heritage sites worth the journey.",
    to: "/destinations",
    accent: "from-violet-500/20 to-fuchsia-600/5",
  },
];

const featuredPlaces = [
  {
    image: shimshalCover,
    tag: "Remote Valley",
    title: "Shimshal — The Lost Valley",
    description:
      "Hidden deep in the Karakoram, Shimshal is raw and profoundly beautiful — jagged peaks, vast landscapes and one of Pakistan's most dramatic valley roads.",
    meta: ["Best: May–Oct", "Hunza, GB"],
    to: "/destination/shimshal",
  },
  {
    image: hunzaCover1,
    tag: "Iconic Landscape",
    title: "Hunza Valley",
    description:
      "The Land of Legends — culture, apricot orchards and hospitality beneath Rakaposhi, Diran, Spantik and Ultar. Lakes, glaciers and living mountain heritage.",
    meta: ["Best: Mar–Nov", "Hunza, GB"],
    to: "/destination/hunza-valley",
  },
  {
    image: latobahCover,
    tag: "Alpine Meadow",
    title: "Latobah & The Rupal Face",
    description:
      "A high meadow above the Bazhin Glacier facing Nanga Parbat's legendary Rupal Face — wide pastures, glacier streams and crowd-free panoramas.",
    meta: ["Best: Jun–Sep", "Astore, GB"],
    to: "/destination/latobah",
  },
];

const Index = () => {
  useSEO({
    title: "Adventures & Expeditions in Pakistan | Mazano Adventures",
    description:
      "Mazano Adventures is a mountaineering service provider in Pakistan offering guided K2 expeditions, adventure treks, winter sports and skiing across the Karakoram. Book online.",
    keywords: [
      "mountaineering service provider in pakistan",
      "expeditions in pakistan",
      "adventures in pakistan",
      "winter sport in pakistan",
      "winter sports pakistan",
      "skiing in pakistan",
      "guided k2 expedition",
      "mountain expeditions pakistan",
      "adventure treks pakistan",
      "karakoram adventures",
    ],
    canonical: "/",
    image: "/og-image.jpg",
    jsonLd: [
      faqPageSchema(faqs),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Mountaineering & Expedition Services in Pakistan",
        serviceType: "Mountaineering, Expeditions, Adventure Treks and Winter Sports",
        description:
          "Guided 8000m expeditions, high-altitude adventure treks and winter sports in Pakistan's Karakoram and Himalayas.",
        provider: { "@type": "TravelAgency", name: "Mazano Adventures", url: "https://www.mazenoadventures.com" },
        areaServed: { "@type": "Country", name: "Pakistan" },
      },
    ],
  });

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />

      {/* Trust stats */}
      <StatsBar
        variant="light"
        items={[
          { value: 15, suffix: "+", label: "Years in the mountains", icon: Award },
          { value: 200, suffix: "+", label: "Expeditions guided", icon: Compass },
          { value: 1200, suffix: "+", label: "Adventurers hosted", icon: Users },
          { value: 4.9, label: "Average guest rating", icon: BadgeCheck },
        ]}
      />

      <FeaturedExpeditions />

      {/* Choose your adventure */}
      <section className="section-muted section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Find your route"
            title="Choose Your Adventure"
            description="From technical eight-thousanders to cultural journeys — there's a mountain with your name on it."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ icon: Icon, title, description, to, accent }, index) => (
              <Reveal key={title} delay={index * 70}>
                <Link
                  to={to}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card card-lift hover:border-primary/40`}
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent}`} />
                  <div className="relative">
                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-primary">
                      Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Winter sports / skiing — keyword-rich, modern copy */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow mb-4">
                <Snowflake className="h-4 w-4" /> Winter Adventures
              </span>
              <h2 className="h2 font-display text-foreground">
                Ski The Snowfields <span className="text-gradient">Above The Clouds</span>
              </h2>
              <p className="lead mt-5 text-base">
                Beyond the climbing season, Pakistan transforms into a winter playground.
                From ski touring in the Karakoram to high-altitude training and snowfield
                expeditions, our local team handles the logistics, equipment and safety —
                so you can chase the best lines.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Plan a winter sport getaway in Skardu or Hunza, combine skiing with mountaineering
                training, or let us design a custom expedition around the season you want.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="mountain" size="lg" asChild className="rounded-xl px-6 font-bold">
                  <Link to="/holiday-tours">Explore Winter Tours <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="rounded-xl px-6 font-bold">
                  <Link to="/contact-us">Plan a Custom Trip</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Snowflake, title: "Guided Ski Trips", to: "/holiday-tours" },
                  { icon: Mountain, title: "Karakoram Expeditions", to: "/expeditions" },
                  { icon: Footprints, title: "High-Altitude Treks", to: "/trekkings" },
                  { icon: CalendarDays, title: "Visa & Trip Planning", to: "/resources" },
                ].map(({ icon: Icon, title, to }) => (
                  <Link
                    key={title}
                    to={to}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-card card-lift hover:border-primary/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold text-foreground">{title}</span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WinterOfferSection />

      {/* Featured places */}
      <section className="section bg-muted/40">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="From our guides"
            title="Places That Stay With You"
            description="Field notes from the corners of Gilgit-Baltistan we know best."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {featuredPlaces.map((place, index) => (
              <Reveal key={place.title} delay={index * 80}>
                <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card shadow-card card-lift hover:border-primary/40">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="img-overlay absolute inset-0" />
                    <span className="absolute left-4 top-4 chip bg-primary/95 text-white">
                      {place.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-foreground">{place.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {place.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {place.meta.map((m) => (
                        <span key={m} className="chip bg-muted text-foreground">{m}</span>
                      ))}
                    </div>
                    <Link
                      to={place.to}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary"
                    >
                      Read the guide <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyBookWithUs />
      <EnquiryForm />
      <FAQ />
      <CTABand
        title="The Mountain Is Calling. Answer It."
        description="Talk to a licensed expedition expert and start building your Pakistan adventure today."
      />
      <Footer />
    </div>
  );
};

export default Index;
