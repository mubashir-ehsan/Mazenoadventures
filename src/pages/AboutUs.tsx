import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import Reveal from "@/components/Reveal";
import StatsBar from "@/components/StatsBar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Shield, Mountain, Award, Users, HeartHandshake, Globe, Leaf, Headphones,
  CheckCircle, Target, MapPin, Phone, ArrowUpRight,
} from "lucide-react";
import coverImage from "@/assets/mazenoadventures poster.webp";
import aboutMe from "@/assets/About Me.webp";
import { useSEO } from "@/hooks/use-seo";

const pillars = [
  { icon: Shield, title: "Licensed & Insured", text: "A government-licensed operator with documented safety protocols." },
  { icon: Target, title: "Expedition Specialists", text: "Focused on 8000m peaks and remote high-altitude terrain." },
  { icon: Users, title: "Expert Local Team", text: "Guides who have spent a lifetime in these mountains." },
  { icon: Mountain, title: "Summit-Minded", text: "Itineraries built around acclimatisation and real summit chances." },
];

const standards = [
  { icon: Shield, label: "Safety record", value: 100, color: "text-emerald-500" },
  { icon: Mountain, label: "Technical expertise", value: 98, color: "text-primary" },
  { icon: HeartHandshake, label: "Client satisfaction", value: 96, color: "text-rose-500" },
  { icon: Globe, label: "Local knowledge", value: 100, color: "text-violet-500" },
  { icon: Leaf, label: "Environmental care", value: 94, color: "text-emerald-500" },
  { icon: Headphones, label: "24/7 support", value: 100, color: "text-secondary" },
];

const services = [
  "Trekking & Mountain Expeditions", "Climbing & Technical Mountaineering",
  "High Altitude Expeditions (8000m+)", "Skiing & Winter Sports",
  "Culture & Heritage Trips", "Jeep Safari Adventures",
  "Vehicle Rentals & Transportation", "Flight Bookings & Travel Coordination",
  "Visa Counseling & Documentation", "Hotel Booking & Accommodation",
  "Equipment Rental & Logistics", "Emergency Support & Rescue Coordination",
];

const AboutUs = () => {
  useSEO({
    title: "About Mazano Adventures | Mountaineering Experts in Pakistan",
    description:
      "Meet Mazano Adventures, a licensed mountaineering service provider in Pakistan specialising in expeditions, adventure treks, winter sports and guided high-altitude climbing.",
    keywords: [
      "about mazano adventures",
      "mountaineering service provider in pakistan",
      "expeditions in pakistan",
      "adventures in pakistan",
      "winter sports pakistan",
      "licensed trekking company pakistan",
    ],
    canonical: "/about-us",
  });

  return (
    <div className="min-h-screen scroll-smooth">
      <Navigation />

      <PageHero
        eyebrow="Since 2010 · Gilgit-Baltistan"
        title="About Mazano Adventures"
        description="Pakistan's premier adventure specialists — local expertise, licensed guides and a safety-first approach to the mountains."
        image={coverImage}
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Badge className="border-0 bg-primary/10 text-primary">Government Licensed · No. 017</Badge>
          <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" /> Tarishing, Nanga Parbat
          </span>
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="h2 font-display text-foreground">Adventure Beyond Limits</h2>
              <p className="lead mt-5 text-base">
                We are a government-licensed team of mountaineers and guides based in the shadow
                of Nanga Parbat. Our mission is simple: deliver extraordinary mountain experiences
                with uncompromising safety and genuine local insight.
              </p>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {[
              { title: "Our Promise", text: "Expert guidance, world-class safety standards and authentic local experiences that stay with you long after the descent." },
              { title: "Why Choose Us", text: "Licensed professionals, 24/7 support and an unmatched knowledge of Pakistan's most spectacular mountain regions." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <Card className="h-full rounded-2xl border-border shadow-card card-lift hover:border-primary/40">
                  <CardContent className="p-8">
                    <h3 className="font-display text-xl font-bold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsBar
        items={[
          { value: 15, suffix: "+", label: "Years guiding", icon: Mountain },
          { value: 200, suffix: "+", label: "Expeditions", icon: Award },
          { value: 1200, suffix: "+", label: "Guests hosted", icon: Users },
          { value: 4.9, label: "Guest rating", icon: Shield },
        ]}
      />

      {/* Pillars */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="What sets us apart"
            title="Professional In Every Detail"
            description="Credentials, experience and a genuine commitment to the people and places we travel through."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-card card-lift hover:border-primary/40">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-mountain text-white shadow-mountain">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="section-muted section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Our standards"
            title="Excellence You Can Measure"
            description="The numbers behind the promises."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {standards.map(({ icon: Icon, label, value, color }, i) => (
              <Reveal key={label} delay={i * 60}>
                <Card className="h-full rounded-2xl border-border shadow-card">
                  <CardContent className="p-7">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                      <Icon className={`h-6 w-6 ${color}`} />
                    </div>
                    <div className="flex items-end justify-between">
                      <h3 className="font-display text-sm font-bold text-foreground">{label}</h3>
                      <span className="font-display text-3xl font-extrabold text-primary">{value}%</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-gradient-sunset" style={{ width: `${value}%` }} />
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Everything in one place"
            title="Complete Mountain Services"
            description="From the first permit to the final summit push — we handle it all."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service} delay={(i % 6) * 50}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 shadow-card transition-colors hover:border-primary/40">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-semibold text-foreground">{service}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guide profile */}
      <section id="about-akhtar" className="section scroll-mt-24 bg-muted/40">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow mb-4">Your guide</span>
              <h2 className="h2 font-display text-foreground">Akhtar Hussain</h2>
              <p className="lead mt-5 text-base">
                A Pakistani guide based in the village of Tarishing, beside Nanga Parbat.
                I specialise in trekking through remote, rarely travelled regions — and in
                journeys that reveal the living culture of my country.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Every route is designed around the mountains, the people who call them home,
                and the safety of the team. Reach out and let's plan something extraordinary.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button variant="mountain" asChild className="rounded-xl px-6 font-bold">
                  <a href="https://wa.me/923459160113" target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2 h-4 w-4" /> WhatsApp <ArrowUpRight className="ml-1 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" asChild className="rounded-xl px-6 font-bold">
                  <a href="mailto:akhtar_nangaparbat@yahoo.com">Email Akhtar</a>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <img
                src={aboutMe}
                alt="Akhtar Hussain — mountain guide based in Tarishing near Nanga Parbat"
                className="w-full rounded-2xl border border-border shadow-lift"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Ready For Your Next Adventure?"
        description="Our expert team is here to turn your mountain dreams into a safe, unforgettable reality."
        primaryLabel="Get In Touch"
      />
      <Footer />
    </div>
  );
};

export default AboutUs;
