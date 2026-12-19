import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { ENQUIRY_FORM_EMBED_URL, ENQUIRY_FORM_URL } from "@/lib/enquiry";

const EnquiryForm = () => {
  return (
    <section className="section bg-muted/40">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Start planning"
          title="Tell Us About Your Adventure"
          description="Fill in the booking enquiry form below — our expedition team will get back to you personally."
        />

        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-lift lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left panel */}
          <div className="relative isolate overflow-hidden bg-gradient-mountain p-8 text-white md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-sm">
                <ExternalLink className="h-3.5 w-3.5" /> Fast &amp; simple
              </span>
              <h3 className="font-display text-3xl font-extrabold leading-tight">
                Every great summit begins with a conversation.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Tell us your goals, experience and dates. We'll build a safe, tailored plan
                around your adventure — and manage every follow-up in one place.
              </p>

              <a
                href={ENQUIRY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-foreground shadow-lg transition-transform hover:scale-105"
              >
                Open form in a new tab <ExternalLink className="h-4 w-4" />
              </a>
              <p className="mt-2 text-xs text-white/60">
                Having trouble with the embedded form? Use the link above.
              </p>

              <div className="mt-10 space-y-5">
                <a href="https://wa.link/d4d1pg" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/60">WhatsApp / Phone</span>
                    <span className="font-bold">+92 345 9160113</span>
                  </span>
                </a>
                <a href="mailto:akhtar_nangaparbat@yahoo.com" className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/60">Email</span>
                    <span className="font-bold">akhtar_nangaparbat@yahoo.com</span>
                  </span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/60">Based in</span>
                    <span className="font-bold">Gilgit-Baltistan, Pakistan</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Form */}
          <Reveal className="bg-white p-2 sm:p-4" delay={100}>
            <iframe
              src={ENQUIRY_FORM_EMBED_URL}
              title="Mazano Adventures booking enquiry form"
              className="h-[860px] w-full rounded-xl border-0 sm:h-[920px]"
              loading="lazy"
              allow="clipboard-write"
            >
              Loading the enquiry form…
            </iframe>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;
