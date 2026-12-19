import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ExpeditionCard from "@/components/ExpeditionCard";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import Reveal from "@/components/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Camera, Users, Heart, Snowflake } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { itemListSchema } from "@/lib/structured-data";
import mountainImage from "@/assets/mountain.webp";
import lahoreCover from "@/assets/lahoretour/lahore-tour-5.webp";
import hunzaCover from "@/assets/HunzaTour/baltit-1.webp";

const featuredTours = [
  {
    id: "hunza-valley-tour",
    title: "Hunza Valley Cultural Tour",
    peak: "Hunza Valley",
    elevation: "2400M",
    duration: "6 Days",
    groupSize: "6-15",
    difficulty: 2,
    minAge: "All Ages",
    pickupLocation: "Gilgit Airport",
    tourType: "Cultural Tour",
    description: "Ancient forts, apricot orchards and legendary hospitality beneath Rakaposhi and Ultar.",
    image: hunzaCover,
    rating: 4.8,
    reviews: 234,
    price: "$1,250",
  },
  {
    id: "skardu-deosai-tour",
    title: "Skardu & Deosai Plains Tour",
    peak: "Deosai Plains",
    elevation: "4100M",
    duration: "7 Days",
    groupSize: "4-12",
    difficulty: 2,
    minAge: "12+",
    pickupLocation: "Skardu Airport",
    tourType: "Nature Tour",
    description: "Wildflower meadows, turquoise lakes and brown bears on the world's second-highest plateau.",
    image: mountainImage,
    rating: 4.7,
    reviews: 156,
    price: "$1,350",
  },
  {
    id: "lahore-cultural-tour",
    title: "Lahore Heritage & Culture Tour",
    peak: "Lahore City",
    elevation: "217M",
    duration: "3 Days",
    groupSize: "8-20",
    difficulty: 1,
    minAge: "All Ages",
    pickupLocation: "Lahore Airport",
    tourType: "Heritage Tour",
    description: "Mughal architecture, vibrant bazaars and the legendary flavours of Pakistan's cultural capital.",
    image: lahoreCover,
    rating: 4.6,
    reviews: 298,
    price: "$650",
  },
];

const highlights = [
  { icon: Plane, title: "Seamless Travel", text: "Flights, transfers and permits arranged end to end." },
  { icon: Camera, title: "Authentic Culture", text: "Real encounters with the people and places you visit." },
  { icon: Users, title: "Made For Everyone", text: "Family-friendly itineraries for every age and fitness." },
  { icon: Heart, title: "Premium Comfort", text: "Carefully chosen stays and personalised service." },
];

const HolidayTours = () => {
  useSEO({
    title: "Adventure & Holiday Tours in Pakistan | Mazano Adventures",
    description:
      "Cultural and nature holiday tours in Pakistan: Hunza, Skardu-Deosai and Lahore. Combine winter sports, skiing and mountaineering with your adventure holiday.",
    keywords: [
      "adventures in pakistan",
      "holiday tours pakistan",
      "hunza valley tour",
      "skardu deosai tour",
      "winter sports pakistan",
      "skiing in pakistan",
      "mountaineering service provider in pakistan",
    ],
    canonical: "/holiday-tours",
    jsonLd: itemListSchema(
      "Adventure & Holiday Tours in Pakistan",
      "/holiday-tours",
      featuredTours.map((tour) => ({
        name: tour.title,
        path: `/expedition/${tour.id}`,
        image: tour.image,
      })),
    ),
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Culture · Wilderness · Winter"
        title="Holiday Tours"
        description="Discover Pakistan's beauty through carefully crafted journeys for every kind of traveller."
      />

      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Hand-picked"
            title="Signature Holiday Tours"
            description="The journeys our guests recommend most — each one fully supported by our local team."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {featuredTours.map((tour) => (
              <ExpeditionCard key={tour.id} {...tour} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-muted section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Why travel with us"
            title="More Than A Holiday"
            description="Thoughtful details that turn a great trip into an unforgettable one."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 70}>
                <Card className="h-full rounded-2xl border-border shadow-card card-lift hover:border-primary/40">
                  <CardContent className="p-7">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-mountain text-white shadow-mountain">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Winter sports highlight */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-mountain p-10 text-white shadow-mountain md:p-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <Snowflake className="mb-5 h-9 w-9" />
              <h2 className="h2 max-w-2xl font-display text-white">Winter Sports & Skiing In Pakistan</h2>
              <p className="mt-4 max-w-2xl text-white/80">
                When the snow falls, the mountains offer a different kind of adventure.
                Explore guided ski trips, snowfield expeditions and winter training in
                Skardu and Hunza with a team that knows every route.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow="Tailor-made"
        title="Build Your Perfect Holiday"
        description="Tell us how you like to travel and we'll put together the itinerary."
        primaryLabel="Start Planning"
      />
      <Footer />
    </div>
  );
};

export default HolidayTours;
