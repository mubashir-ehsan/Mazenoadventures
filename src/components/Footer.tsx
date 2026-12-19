import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Mail, MapPin, Instagram, MessageCircle, Star, ArrowUpRight } from "lucide-react";
import Logo from "@/assets/MazenoadventureLogo.png";

const linkGroups = [
  {
    title: "Expeditions",
    to: "/expeditions",
    links: [
      { label: "K2 (8611m)", to: "/expedition/k2-expedition" },
      { label: "Broad Peak (8047m)", to: "/expedition/broad-peak-expedition" },
      { label: "Nanga Parbat (8126m)", to: "/expedition/nanga-parbat-expedition" },
      { label: "Gasherbrum I (8080m)", to: "/expedition/gasherbrum-i-expedition" },
      { label: "Gasherbrum II (8035m)", to: "/expedition/gasherbrum-ii-expedition" },
    ],
  },
  {
    title: "Treks & Tours",
    to: "/trekkings",
    links: [
      { label: "K2 Base Camp Trek", to: "/trek/k2-base-camp-trek" },
      { label: "Gondogoro La Trek", to: "/trek/gondogoro-la-trek" },
      { label: "Snow Lake Trek", to: "/trek/snow-lake-bifo-hispar-trek" },
      { label: "Fairy Meadows Trek", to: "/trek/rakaposhi-base-camp-trek" },
      { label: "Holiday Tours", to: "/holiday-tours" },
    ],
  },
  {
    title: "Explore",
    to: "/destinations",
    links: [
      { label: "Destinations", to: "/destinations" },
      { label: "Hunza Valley", to: "/destination/hunza-valley" },
      { label: "Skardu", to: "/destination/skardu" },
      { label: "Travel Resources", to: "/resources" },
      { label: "About Us", to: "/about-us" },
    ],
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    window.location.href = `mailto:akhtarnagabarbat@gmail.com?subject=${encodeURIComponent(
      "Newsletter subscription",
    )}&body=${encodeURIComponent(`Please add ${email} to the Mazano Adventures newsletter.`)}`;
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-mountain-rock text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="Mazano Adventures home">
              <img
                src={Logo}
                alt="Mazano Adventures"
                data-no-preview="true"
                draggable={false}
                className="h-24 w-auto invert brightness-0"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              A government-licensed mountaineering team delivering safe, unforgettable
              expeditions and adventures across Pakistan's Karakoram and Himalayas.
            </p>

            <div className="mt-6 space-y-3 text-sm text-white/75">
              <a href="tel:+923459160113" className="flex items-center gap-3 transition-colors hover:text-primary">
                <Phone className="h-4 w-4 text-primary" /> +92 345 9160113
              </a>
              <a href="mailto:akhtar_nangaparbat@yahoo.com" className="flex items-center gap-3 transition-colors hover:text-primary">
                <Mail className="h-4 w-4 text-primary" /> akhtar_nangaparbat@yahoo.com
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Post Office Tarnishing, Astore, Gilgit-Baltistan</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {linkGroups.map((group) => (
            <div key={group.title}>
              <Link
                to={group.to}
                className="mb-5 inline-flex items-center gap-1 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:text-primary"
              >
                {group.title} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/65 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h3 className="font-display text-lg font-bold">Never miss an expedition</h3>
            <p className="mt-1 text-sm text-white/65">
              Get trip updates, availability and mountain stories — straight to your inbox.
            </p>
          </div>
          <form onSubmit={onSubscribe} className="flex w-full max-w-md gap-2">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              className="h-11 rounded-lg border-white/20 bg-white/10 text-white placeholder:text-white/50 focus-visible:ring-primary"
            />
            <Button type="submit" variant="secondary" className="h-11 rounded-lg px-6 font-bold">
              Subscribe
            </Button>
          </form>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 md:flex-row">
          <p className="text-center text-xs text-white/55 md:text-left">
            © {new Date().getFullYear()} Mazano Adventures. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {[
              { href: "https://www.instagram.com/mazeno_adventures/", icon: Instagram, label: "Instagram" },
              { href: "https://wa.link/d4d1pg", icon: MessageCircle, label: "WhatsApp" },
              { href: "mailto:akhtar_nangaparbat@yahoo.com", icon: Mail, label: "Email" },
              { href: "https://g.page/r/CSsDykUxgI-LEBM/review", icon: Star, label: "Google Reviews" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/70 transition-all hover:border-primary hover:bg-primary/15 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
