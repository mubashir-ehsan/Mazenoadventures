import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/hooks/use-theme";
import Logo from "@/assets/MazenoadventureLogo.png";

const navigationItems = [
  { name: "Home", path: "/" },
  { name: "Expeditions", path: "/expeditions" },
  { name: "Trekkings", path: "/trekkings" },
  { name: "Holiday Tours", path: "/holiday-tours" },
  { name: "Destinations", path: "/destinations" },
  { name: "Resources", path: "/resources" },
  { name: "About", path: "/about-us" },
  { name: "Contact", path: "/contact-us" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="relative z-50">
      {/* Utility bar */}
      <div className="bg-mountain-rock text-white/80">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex h-9 items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4 sm:gap-6">
              <a
                href="tel:+923459160113"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                aria-label="Call +92 345 9160113"
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                <span className="hidden sm:inline">+92 345 9160113</span>
              </a>
              <a
                href="mailto:akhtar_nangaparbat@yahoo.com"
                className="hidden items-center gap-1.5 transition-colors hover:text-white md:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                <span>Gilgit-Baltistan, Pakistan</span>
              </a>
            </div>
            <a
              href="https://wa.link/d4d1pg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-primary"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "glass border-border/60 shadow-card"
            : "border-transparent bg-background/95 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-4 md:h-20">
            {/* Logo */}
            <Link to="/" className="group flex shrink-0 items-center" aria-label="Mazano Adventures home">
              <img
                src={Logo}
                alt="Mazano Adventures"
                data-no-preview="true"
                draggable={false}
                className={`h-12 w-auto transition-all duration-300 group-hover:drop-shadow-md md:h-16 ${
                  theme === "dark" ? "invert brightness-0" : ""
                }`}
              />
            </Link>

            {/* Desktop links */}
            <nav className="hidden items-center gap-6 xl:gap-7 lg:flex" aria-label="Main navigation">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative py-2 text-[13px] font-semibold transition-colors xl:text-sm ${
                    isActive(item.path)
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-primary transition-all duration-300 ${
                      isActive(item.path) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
              <Button
                variant="mountain"
                size="sm"
                asChild
                className="hidden rounded-lg px-5 font-semibold sm:inline-flex"
              >
                <Link to="/contact-us">
                  Book Now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <div className="sm:hidden">
                <ThemeToggle />
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl lg:hidden"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile menu */}
          <div
            id="mobile-navigation"
            className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${
              isMenuOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <nav className="grid gap-1 border-t border-border/60 py-4" aria-label="Mobile navigation">
              {navigationItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive(item.path)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted"
                  }`}
                  style={{
                    animation: isMenuOpen
                      ? `slideInFromLeft 0.35s ease-out ${index * 35}ms both`
                      : "none",
                  }}
                >
                  {item.name}
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              ))}
              <a
                href="https://wa.link/d4d1pg"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
