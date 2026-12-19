import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CheckCircle, Clock, MessageCircle, Snowflake, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { winterOffer } from "@/lib/offers";

const WinterOfferSection = () => {
  return (
    <section className="section bg-mountain-rock text-white">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Limited winter departure"
          title="Winter 2027 — Best Offer"
          description="Experience Nanga Parbat in its quietest, most dramatic season. Early-bird rates are live for a small winter team."
          inverted
        />

        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Image */}
            <div className="relative min-h-[280px] overflow-hidden lg:min-h-[440px]">
              <img
                src={winterOffer.image}
                alt="Snow-covered peaks near Nanga Parbat in winter"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mountain-rock/80 via-transparent to-transparent lg:bg-gradient-to-r" />
              <div className="absolute left-6 top-6 flex flex-col gap-2">
                <span className="chip bg-secondary text-white shadow-lg">Best Offer 2027</span>
                <span className="chip w-fit bg-black/40 text-white backdrop-blur-md">
                  <Snowflake className="h-3.5 w-3.5" /> Winter Sport
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-7 md:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3 text-xs text-white/70">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-orange-300" /> {winterOffer.duration}</span>
                <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-orange-300" /> {winterOffer.group}</span>
                <span className="flex items-center gap-1.5"><Snowflake className="h-4 w-4 text-orange-300" /> {winterOffer.season}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                {winterOffer.title}
              </h3>
              <p className="mt-2 text-sm text-orange-300">{winterOffer.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{winterOffer.description}</p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {winterOffer.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-white/80">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-white/50">Early-bird price</span>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-3xl font-extrabold text-white">{winterOffer.price}</span>
                    <span className="text-sm text-white/40 line-through">{winterOffer.wasPrice}</span>
                    <span className="chip bg-emerald-500/15 text-emerald-300">Save {winterOffer.save}</span>
                  </div>
                  <span className="mt-1 block text-[11px] font-semibold text-orange-300">{winterOffer.deadline}</span>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button variant="mountain" asChild className="h-11 rounded-xl px-5 font-bold">
                    <Link to="/contact-us">
                      Claim Offer <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="h-11 rounded-xl border-white/25 bg-white/5 px-5 font-bold text-white hover:bg-white/15 hover:text-white"
                  >
                    <a href="https://wa.link/d4d1pg" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WinterOfferSection;
