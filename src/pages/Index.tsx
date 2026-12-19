import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedExpeditions from "@/components/FeaturedExpeditions";
import WhyBookWithUs from "@/components/WhyBookWithUs";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";
import { faqs } from "@/lib/faqs";
import { faqPageSchema } from "@/lib/structured-data";
import Footer from "@/components/Footer";
import { useSEO } from "@/hooks/use-seo";
import { Link } from "react-router-dom";
import shimshalCover from "@/assets/shimshal/Shimshal-Autumn-Forest-CMP.jpg";
import hunzaCover1 from "@/assets/hunza peaks/hunza pik.jpeg";
import hunzaCover2 from "@/assets/hunza peaks/hunza rockrin.jpeg";
import hunzaCover3 from "@/assets/hunza peaks/puso hunza.jpeg";
import latobahCover from "@/assets/latbo/latbo 1.jpeg";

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
      <FeaturedExpeditions />

      {/* Keyword-rich content section: winter sports / skiing in Pakistan */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <p className="uppercase tracking-wide text-sm text-secondary font-semibold mb-2">Winter adventures</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Winter Sports &amp; Skiing in Pakistan
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Mazano Adventures is a mountaineering service provider in Pakistan delivering guided expeditions,
                adventure treks and winter sport experiences across the Karakoram and Himalayas. From a winter sport
                getaway in the snowfields of Skardu and Hunza to high-altitude skiing and mountaineering training, our
                local guides handle logistics, equipment and safety so you can focus on the mountains.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Plan an adventure with Pakistan&apos;s trusted expedition team — winter sports, skiing, trekking and
                8000m mountaineering services under one roof.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/destinations" className="inline-flex items-center justify-center px-5 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition">
                  Explore Winter Destinations
                </Link>
                <Link to="/contact-us" className="inline-flex items-center justify-center px-5 py-2 rounded-md border border-input hover:bg-muted/50 transition">
                  Plan Your Adventure
                </Link>
              </div>
            </div>
            <ul className="grid gap-3">
              {[
                ["Guided ski trips & winter sport tours", "/holiday-tours"],
                ["Karakoram mountaineering expeditions", "/expeditions"],
                ["High-altitude adventure treks", "/trekkings"],
                ["Visa, insurance & trip planning help", "/resources"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="block rounded-lg border border-border bg-background px-5 py-4 hover:border-primary transition">
                    <span className="font-semibold text-foreground">{label}</span>
                    <span className="block text-sm text-muted-foreground">Learn more &rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Post: Shimshal + Hunza (combined) */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Post</h2>
            <p className="text-muted-foreground">From our popular places and guides</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-stretch">
            {/* Card 1: Shimshal */}
            <article className="grid grid-rows-[auto,1fr] gap-4">
              <div className="relative h-56 md:h-64 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={shimshalCover}
                  alt="Shimshal The Lost Valley of Hunza"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="uppercase tracking-wide text-sm text-secondary font-semibold mb-2">Popular Place</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Shimshal The Lost Valley of Hunza</h3>
                <p className="text-muted-foreground mb-6">
                  Hidden deep in the Karakoram, Shimshal is remote, rugged, and profoundly beautiful. Venture far off the
                  beaten path—jagged peaks, vast landscapes, and one of Pakistan’s most dramatic valley roads.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-muted text-foreground">Best: May–Oct</span>
                  <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-muted text-foreground">Region: Hunza, GB</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link to="/destination/shimshal" className="inline-flex items-center justify-center px-5 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition">
                    Read Guide
                  </Link>
                  <Link to="/contact-us" className="inline-flex items-center justify-center px-5 py-2 rounded-md border border-input hover:bg-muted/50 transition">
                    Book with Mazano
                  </Link>
                </div>
              </div>
            </article>

            {/* Card 2: Hunza Valley Tour */}
            <article className="grid grid-rows-[auto,1fr] gap-4">
              <div className="relative h-56 md:h-64 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={hunzaCover1}
                  alt="Hunza Valley Tour"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="uppercase tracking-wide text-sm text-secondary font-semibold mb-2">Popular Place</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Hunza Valley Tour</h3>
                <p className="text-muted-foreground mb-6">
                  Acclaimed as the Land of Legends—culture, landscapes, and hospitality surrounded by Rakaposhi, Diran,
                  Spantik, Shishper, Ultar and more. Lakes, glaciers, unique architecture, and vibrant community life.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-muted text-foreground">Best: Mar–Nov</span>
                  <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-muted text-foreground">Region: Hunza, GB</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link to="/destination/hunza-valley" className="inline-flex items-center justify-center px-5 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition">
                    Read Guide
                  </Link>
                  <Link to="/contact-us" className="inline-flex items-center justify-center px-5 py-2 rounded-md border border-input hover:bg-muted/50 transition">
                    Book with Mazano
                  </Link>
                </div>
              </div>
            </article>

            {/* Card 3: Latobah (Rupal Valley, Nanga Parbat) */}
            <article className="grid grid-rows-[auto,1fr] gap-4">
              <div className="relative h-56 md:h-64 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={latobahCover}
                  alt="Latobah (Rupal Valley, Nanga Parbat)"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="uppercase tracking-wide text-sm text-secondary font-semibold mb-2">Popular Place</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Latobah (Rupal Valley, Nanga Parbat)</h3>
                <p className="text-muted-foreground mb-6">
                  A high alpine meadow above the Bazhin Glacier, facing the legendary Rupal Face of Nanga Parbat. Wide
                  pastures, glacier-fed streams, and panoramic views—ideal for trekkers seeking raw, crowd-free scenery.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-muted text-foreground">Best: mid-Jun–Sep</span>
                  <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-muted text-foreground">Region: Rupal Valley, Astore</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link to="/destination/latobah" className="inline-flex items-center justify-center px-5 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition">
                    Read Guide
                  </Link>
                  <Link to="/contact-us" className="inline-flex items-center justify-center px-5 py-2 rounded-md border border-input hover:bg-muted/50 transition">
                    Book with Mazano
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <WhyBookWithUs />
      <EnquiryForm />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
