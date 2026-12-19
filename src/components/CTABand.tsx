import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

interface CTABandProps {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

const CTABand = ({
  eyebrow = "Your next summit starts here",
  title,
  description,
  primaryLabel = "Plan Your Adventure",
  primaryHref = "/contact-us",
  secondaryLabel = "Explore Expeditions",
  secondaryHref = "/expeditions",
}: CTABandProps) => {
  return (
    <section className="relative isolate overflow-hidden section">
      <div className="absolute inset-0 -z-10 bg-gradient-sunset" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.18),transparent_45%)]" />

      <Reveal className="container mx-auto px-4 max-w-4xl text-center text-white">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
          {eyebrow}
        </span>
        <h2 className="h2 font-display text-white">{title}</h2>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 md:text-lg">
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            asChild
            className="h-12 rounded-xl bg-white px-7 font-bold text-foreground shadow-lg transition-transform hover:scale-105"
          >
            <a href={primaryHref}>
              {primaryLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          {secondaryLabel && (
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 rounded-xl border-white/40 bg-white/5 px-7 font-semibold text-white transition-colors hover:bg-white/15 hover:text-white"
            >
              <a href={secondaryHref}>{secondaryLabel}</a>
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  );
};

export default CTABand;
