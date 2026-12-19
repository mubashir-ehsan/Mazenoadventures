import ExpeditionCard from "./ExpeditionCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { expeditions } from "@/lib/expeditions";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";

const FeaturedExpeditions = () => {
  const featured = expeditions.slice(0, 4);

  return (
    <section className="section bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="The 8000ers"
          title="Stand On Top Of The World"
          description="Professionally guided expeditions to Pakistan's eight-thousanders — K2, Broad Peak, Nanga Parbat and the Gasherbrums."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((expedition) => (
            <ExpeditionCard key={expedition.id} {...expedition} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="mountain" size="lg" asChild className="rounded-xl px-7 font-bold">
            <Link to="/expeditions">
              View All Expeditions <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedExpeditions;
