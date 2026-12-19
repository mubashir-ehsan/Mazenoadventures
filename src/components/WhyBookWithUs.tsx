import { Shield, Clock, Award, Users, Mountain, HeartHandshake } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const features = [
  {
    icon: Shield,
    title: "Safety, Always",
    description: "Satellite communication, proven emergency protocols and a 100% safety record on every trip.",
  },
  {
    icon: Users,
    title: "Local Experts",
    description: "Government-licensed guides with decades of first-hand knowledge of Pakistan's high mountains.",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Transparent, all-inclusive pricing with no hidden costs — exceptional value at every altitude.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "A dedicated team available around the clock, before, during and after your expedition.",
  },
  {
    icon: Mountain,
    title: "Curated Adventures",
    description: "Hand-picked itineraries for 8000m summits, remote treks and cultural discovery.",
  },
  {
    icon: HeartHandshake,
    title: "Travel With Purpose",
    description: "Fair porter wages, local communities and responsible, low-impact mountaineering.",
  },
];

const WhyBookWithUs = () => {
  return (
    <section className="section-muted section">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Why Mazano"
          title="Built For The climb. Backed By Experience."
          description="We combine elite mountain logistics with genuine local expertise so you can focus on the summit, not the details."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80}>
              <div className="group h-full rounded-2xl border border-border bg-card p-7 shadow-card card-lift hover:border-primary/40">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-mountain text-white shadow-mountain transition-transform duration-300 group-hover:scale-110">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyBookWithUs;
