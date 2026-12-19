import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import Reveal from "@/components/Reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText, Shield, Plane, AlertTriangle, Phone, MapPin, Clock, CheckCircle, ArrowUpRight,
} from "lucide-react";
import { useSEO } from "@/hooks/use-seo";

const visaSteps = [
  {
    step: 1,
    title: "Assess & Prepare",
    text: "Confirm the right visa category for your trip and gather your documents — valid passport, photo and travel plan. We can supply an invitation letter on request.",
  },
  {
    step: 2,
    title: "Apply Online",
    text: "Create an account on the Pakistan Online Visa Portal, complete the form, upload documents and pay the fee. You'll receive updates by email.",
  },
  {
    step: 3,
    title: "Travel With Confidence",
    text: "Once approved, we'll help you coordinate flights, permits and ground logistics so your arrival is seamless from the moment you land.",
  },
];

const insuranceFeatures = [
  { icon: MapPin, title: "Local Ground Support", text: "A trusted in-country partner delivers fast, reliable assistance wherever you are." },
  { icon: Shield, title: "Emergency Coverage", text: "Medical and security support for accidents, illness and unexpected disruption." },
  { icon: AlertTriangle, title: "High-Altitude Ready", text: "Coverage designed for remote treks such as Concordia and Fairy Meadows." },
  { icon: Phone, title: "24/7 Assistance", text: "Expert help is always one call away, anywhere in the world." },
];

const challenges = [
  "Acute Mountain Sickness (AMS) and other altitude-related risks",
  "Unpredictable weather in high mountain regions",
  "Limited access to immediate medical facilities",
  "Weather-related flight delays",
  "Logistical constraints in remote areas",
  "The physical demands of high-altitude trekking and climbing",
];

const coverage = [
  "Trekking and climbing coverage",
  "Emergency evacuation services",
  "Medical support for altitude sickness or injury",
  "Trip cancellation and delay protection",
  "Remote medical access in the Karakoram and Himalayas",
  "24/7 emergency help and support",
];

const Resources = () => {
  useSEO({
    title: "Travel Resources & Visa Guide | Mazano Adventures Pakistan",
    description:
      "Plan your Pakistan adventure: visa steps, travel and high-altitude insurance, safety advice and emergency contacts from Mazano Adventures mountaineering experts.",
    keywords: [
      "pakistan visa for tourists",
      "mountaineering insurance pakistan",
      "adventure travel safety pakistan",
      "expeditions in pakistan",
      "winter sports pakistan",
      "mountaineering service provider in pakistan",
    ],
    canonical: "/resources",
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Plan with confidence"
        title="Travel Resources"
        description="Visas, insurance and safety advice — everything you need to arrive prepared and climb with peace of mind."
      />

      {/* Visa */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Getting here"
            title="Visa Assistance"
            description="A clear, three-step path to your Pakistan tourist visa — with our team at your side."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {visaSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 80}>
                <Card className="h-full rounded-2xl border-border shadow-card card-lift hover:border-primary/40">
                  <CardContent className="p-7">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-mountain font-display text-lg font-extrabold text-white shadow-mountain">
                      {step.step}
                    </div>
                    <h3 className="font-display text-lg font-bold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="mountain" size="lg" asChild className="rounded-xl px-7 font-bold">
              <a href="https://visa.nadra.gov.pk/" target="_blank" rel="noopener noreferrer">
                <Plane className="mr-2 h-5 w-5" /> Start Visa Application <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="section-muted section">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Climb protected"
            title="Travel Insurance"
            description="The right cover matters more at altitude. We'll point you to protection built for real mountain conditions."
          />
          <div className="mx-auto mb-12 max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <Badge className="mb-4 border-0 bg-primary/10 text-primary">Recommended for every expedition</Badge>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Whether you're heading to K2 Base Camp, exploring the culture of Lahore or trekking
              through Hunza, reliable travel insurance is one of the most important items on your
              checklist. Mazano Adventures strongly recommends securing cover before you travel.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {insuranceFeatures.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 70}>
                <Card className="h-full rounded-2xl border-border shadow-card card-lift">
                  <CardContent className="p-6">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-base font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Card className="h-full rounded-2xl border-border shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-destructive">
                    <AlertTriangle className="h-5 w-5" /> Challenges of High-Altitude Treks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {challenges.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
            <Reveal delay={100}>
              <Card className="h-full rounded-2xl border-border shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-600">
                    <Shield className="h-5 w-5" /> Coverage & Emergency Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {coverage.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Budget guide */}
      <section className="section bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Transparent pricing"
            title="Trip Budgets At A Glance"
            description="Indicative per-person prices in USD, benchmarked against leading Pakistan operators. Final quotes depend on dates, group size and inclusions."
          />

          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <div className="grid grid-cols-1 border-b border-border bg-muted/40 px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground md:grid-cols-[2fr_1fr_1.4fr]">
                <span>Adventure</span><span>Typical budget</span><span className="hidden md:block">Best for</span>
              </div>
              {[
                { name: "8000m Peak Expeditions", price: "$10,900 – $12,500", fit: "Experienced high-altitude climbers" },
                { name: "High-Altitude Treks", price: "$1,250 – $3,900", fit: "Fit trekkers, from first-timers to experts" },
                { name: "Cultural & Holiday Tours", price: "$650 – $1,350", fit: "Families, couples and small groups" },
                { name: "Short Destination Tours", price: "$180 – $650", fit: "1–6 day add-ons and city breaks" },
              ].map((row, i) => (
                <div key={row.name} className={`grid grid-cols-1 gap-1 px-6 py-5 md:grid-cols-[2fr_1fr_1.4fr] md:items-center ${i % 2 ? "bg-muted/20" : ""}`}>
                  <span className="font-display font-bold text-foreground">{row.name}</span>
                  <span className="font-bold text-primary">{row.price}</span>
                  <span className="text-sm text-muted-foreground">{row.fit}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="flex items-center gap-2 font-display font-bold text-emerald-600">
                  <CheckCircle className="h-5 w-5" /> Usually included
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Government permits, licensed local guides, porters, camping and communal gear,
                  meals on trek, ground transport and airport transfers.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="flex items-center gap-2 font-display font-bold text-secondary">
                  <AlertTriangle className="h-5 w-5" /> Usually excluded
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  International flights, personal climbing gear, travel and rescue insurance,
                  visa fees, gratuities and optional extras.
                </p>
              </div>
            </Reveal>
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            Prices are per person in USD based on double occupancy and are subject to seasonal change. Private departures and custom itineraries are quoted individually.
          </p>
        </div>
      </section>

      {/* Tips */}
      <section className="section bg-muted/40">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Know before you go"
            title="Essential Travel Tips"
            description="Small details that make a big difference at altitude."
          />
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="rounded-2xl border-border shadow-card">
              <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /> Best Time to Visit</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Spring (Mar–May):</strong> lower-altitude treks and valleys</p>
                <p><strong className="text-foreground">Summer (Jun–Aug):</strong> high-altitude expeditions</p>
                <p><strong className="text-foreground">Autumn (Sep–Nov):</strong> culture and clear views</p>
                <p><strong className="text-foreground">Winter (Dec–Feb):</strong> skiing and snow sports</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-border shadow-card">
              <CardHeader><CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> What to Pack</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Layered clothing and a warm shell</p>
                <p>Sturdy boots, gloves and a warm hat</p>
                <p>UV sunglasses and high-SPF sunscreen</p>
                <p>Personal first-aid kit and water purification</p>
                <p>Sleeping bag and gear rated for altitude</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-border shadow-card">
              <CardHeader><CardTitle className="flex items-center gap-2"><Phone className="h-5 w-5 text-primary" /> Emergency Contacts</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Mazano Adventures:</strong> <a href="https://wa.link/d4d1pg" className="text-primary underline underline-offset-4">+92 345 9160113</a></p>
                <p><strong className="text-foreground">Tourist Police:</strong> 1422</p>
                <p><strong className="text-foreground">Emergency Services:</strong> 15</p>
                <p><strong className="text-foreground">Embassy/Consulate:</strong> register on arrival</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="We've got your back"
        title="Questions Before You Go?"
        description="Ask us anything about visas, insurance or preparation — we answer personally."
        primaryLabel="Get In Touch"
      />
      <Footer />
    </div>
  );
};

export default Resources;
