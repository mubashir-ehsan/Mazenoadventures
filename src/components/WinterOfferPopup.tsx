import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowUpRight, CheckCircle, Clock, MessageCircle, Snowflake, Users } from "lucide-react";
import { WINTER_OFFER_SEEN_KEY, winterOffer } from "@/lib/offers";

const WinterOfferPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(WINTER_OFFER_SEEN_KEY) === "true";
    } catch {
      seen = false;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      try {
        localStorage.setItem(WINTER_OFFER_SEEN_KEY, "true");
      } catch {
        /* storage unavailable — the popup simply reappears next visit */
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="max-w-3xl gap-0 overflow-hidden border-0 bg-mountain-rock p-0 text-white shadow-2xl sm:rounded-3xl [&>button]:!right-4 [&>button]:!top-4 [&>button]:h-9 [&>button]:w-9 [&>button]:rounded-full [&>button]:bg-white/10 [&>button]:opacity-100 [&>button]:text-white [&>button]:hover:bg-white/20"
        aria-describedby="winter-offer-description"
      >
        <div className="grid md:grid-cols-[0.85fr_1.15fr]">
          {/* Offer image */}
          <div className="relative h-44 overflow-hidden md:h-auto md:min-h-[480px]">
            <img
              src={winterOffer.image}
              alt="Snow-covered glacier and peaks near Nanga Parbat"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mountain-rock via-mountain-rock/20 to-transparent md:bg-gradient-to-r" />
            <div className="absolute left-5 top-5 flex flex-col gap-2">
              <span className="chip bg-secondary text-white shadow-lg">Best Offer 2027</span>
              <span className="chip w-fit bg-white/15 text-white backdrop-blur-md">
                <Snowflake className="h-3.5 w-3.5" /> Winter Sport
              </span>
            </div>
            <div className="absolute bottom-5 left-5 md:hidden">
              <span className="font-display text-2xl font-extrabold">Winter 2027</span>
            </div>
          </div>

          {/* Offer details */}
          <div className="relative isolate p-7 md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-primary/25 blur-3xl" />

            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-300" />
              Early bird · Only 8 spots
            </span>

            <DialogTitle className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {winterOffer.title}
            </DialogTitle>
            <DialogDescription id="winter-offer-description" className="mt-2 text-sm text-white/70">
              {winterOffer.tagline}
            </DialogDescription>

            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {winterOffer.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/75">
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-orange-300" /> {winterOffer.duration}</span>
              <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-orange-300" /> {winterOffer.group}</span>
              <span className="flex items-center gap-1.5"><Snowflake className="h-4 w-4 text-orange-300" /> {winterOffer.season}</span>
            </div>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {winterOffer.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-white/80">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-end gap-3 border-t border-white/10 pt-5">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-white/50">Early-bird price</span>
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-extrabold text-white">{winterOffer.price}</span>
                  <span className="text-sm text-white/40 line-through">{winterOffer.wasPrice}</span>
                </div>
              </div>
              <span className="chip mb-1 bg-emerald-500/15 text-emerald-300">Save {winterOffer.save}</span>
            </div>

            <p className="mt-2 text-[11px] font-semibold text-orange-300">{winterOffer.deadline}</p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button variant="mountain" asChild className="h-11 rounded-xl px-5 font-bold">
                <Link to="/contact-us" onClick={() => handleOpenChange(false)}>
                  Claim Early-Bird Offer <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                asChild
                className="h-11 rounded-xl border-white/25 bg-white/5 px-5 font-bold text-white hover:bg-white/15 hover:text-white"
              >
                <a href="https://wa.link/d4d1pg" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> Ask on WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-3 text-[10px] text-white/40">
              Limited winter slots. Prices per person in USD, subject to permit availability.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WinterOfferPopup;
