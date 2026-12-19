import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, MapPin, Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";

interface ExpeditionCardProps {
  id: string;
  title: string;
  peak: string;
  elevation: string;
  duration: string;
  groupSize: string;
  difficulty: number;
  minAge: string;
  pickupLocation: string;
  tourType: string;
  description: string;
  image: string;
  rating?: number;
  reviews?: number;
  price?: string;
}

const difficultyLabel = (level: number) =>
  ["", "Easy", "Moderate", "Engaging", "Challenging", "Extreme"][level] ?? "Challenging";

const ExpeditionCard = ({
  id,
  title,
  elevation,
  duration,
  groupSize,
  difficulty,
  pickupLocation,
  tourType,
  description,
  image,
  rating = 4.8,
  reviews = 127,
  price,
}: ExpeditionCardProps) => {
  return (
    <Reveal className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card card-lift hover:border-primary/40">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            decoding="async"
          />
          <div className="img-overlay absolute inset-0" />
          <Badge className="absolute left-4 top-4 border-0 bg-primary/95 font-bold text-white shadow-lg backdrop-blur-sm">
            {elevation}
          </Badge>
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-orange-300 text-orange-300" />
            {rating} <span className="font-normal text-white/70">({reviews})</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            {tourType}
          </span>
          <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
            {title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          {/* Facts */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              <span className="font-medium text-foreground">{duration}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4 shrink-0 text-primary" />
              <span className="font-medium text-foreground">{groupSize} people</span>
            </div>
            <div className="col-span-2 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span>{pickupLocation}</span>
            </div>
          </div>

          {/* Difficulty */}
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Difficulty
            </span>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-5 rounded-full ${
                    i < difficulty ? "bg-gradient-sunset" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-foreground">{difficultyLabel(difficulty)}</span>
          </div>

          {/* CTA */}
          <div className="mt-6 flex items-center justify-between gap-3 pt-1">
            <div>
              {price && (
                <>
                  <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
                    From
                  </span>
                  <span className="font-display text-xl font-extrabold text-foreground">
                    {price}
                  </span>
                </>
              )}
            </div>
            <Button variant="mountain" size="sm" asChild className="rounded-lg px-4 font-bold">
              <Link to={`/expedition/${id}`}>
                View Details <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export default ExpeditionCard;
