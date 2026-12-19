import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, MessageCircle, ClipboardList, ArrowUpRight } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { ENQUIRY_FORM_URL } from "@/lib/enquiry";

const contactCards = [
  {
    icon: ClipboardList,
    title: "Booking Enquiries",
    lines: ["One form for every trip request", "We reply personally, usually within hours"],
    href: ENQUIRY_FORM_URL,
    action: "Open the form",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp / Phone",
    lines: ["+92 345 9160113"],
    href: "https://wa.link/d4d1pg",
    action: "Chat now",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["akhtar_nangaparbat@yahoo.com", "akhtarnagabarbat@gmail.com"],
    href: "mailto:akhtar_nangaparbat@yahoo.com",
    action: "Send an email",
  },
  {
    icon: MapPin,
    title: "Base Camp",
    lines: ["Post Office Tarnishing, Astore", "Gilgit-Baltistan, Pakistan"],
  },
  {
    icon: Clock,
    title: "Availability",
    lines: ["24/7 expedition support", "Replies within a few hours"],
  },
];

const ContactUs = () => {
  useSEO({
    title: "Contact Mazano Adventures | Mountaineering in Pakistan",
    description:
      "Contact Mazano Adventures, a mountaineering service provider in Pakistan. Book expeditions, adventure treks and winter sports via WhatsApp, phone or email.",
    keywords: [
      "contact mountaineering pakistan",
      "mountaineering service provider in pakistan",
      "expeditions in pakistan",
      "adventures in pakistan",
      "winter sports pakistan",
      "book k2 expedition pakistan",
      "adventure tours pakistan",
    ],
    canonical: "/contact-us",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: "Mazano Adventures",
      url: "https://www.mazenoadventures.com/contact-us",
      email: ["akhtar_nangaparbat@yahoo.com", "akhtarnagabarbat@gmail.com"],
      telephone: "+92 345 9160113",
      sameAs: ["https://wa.link/d4d1pg"],
      areaServed: "Pakistan",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Post Office Tarnishing",
        addressLocality: "Tehsil Shouter",
        addressRegion: "Gilgit-Baltistan",
        addressCountry: "PK",
      },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      }],
    },
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="We're here to help"
        title="Contact Us"
        description="Talk directly to the guides who plan and lead our expeditions. No call centres — just mountain people."
      />

      <section className="section-sm bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map(({ icon: Icon, title, lines, href, action }, i) => (
              <Reveal key={title} delay={i * 70}>
                <Card className="h-full rounded-2xl border-border shadow-card card-lift hover:border-primary/40">
                  <CardContent className="flex h-full flex-col p-6">
                    <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-mountain text-white shadow-mountain">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold">{title}</h3>
                    <div className="mt-2 flex-1 space-y-1 text-sm text-muted-foreground">
                      {lines.map((line) => <p key={line} className="break-all">{line}</p>)}
                    </div>
                    {href && (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                        {action} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryForm />

      <section className="bg-mountain-rock py-14 text-white">
        <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
          <div>
            <h3 className="font-display text-2xl font-bold">Prefer to talk it through?</h3>
            <p className="mt-1 text-sm text-white/65">A quick WhatsApp message is the fastest way to reach us.</p>
          </div>
          <Button variant="secondary" asChild className="rounded-xl px-6 font-bold">
            <a href="https://wa.link/d4d1pg" target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-4 w-4" /> Chat on WhatsApp
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
