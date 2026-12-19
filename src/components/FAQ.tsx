import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/faqs";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { MessageCircle, ClipboardList } from "lucide-react";
import { ENQUIRY_FORM_URL } from "@/lib/enquiry";

const FAQ = () => {
  return (
    <section className="section bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Good to know"
          title="Frequently Asked Questions"
          description="Everything you need before you commit to the mountain."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <Reveal>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="overflow-hidden rounded-xl border border-border bg-card px-5 shadow-card transition-colors data-[state=open]:border-primary/40"
                >
                  <AccordionTrigger className="py-5 text-left text-sm font-bold text-foreground hover:no-underline sm:text-base">
                    <span className="flex items-center gap-3">
                      <span className="font-display text-xs font-extrabold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>

          <Reveal delay={120}>
            <div className="sticky top-28 overflow-hidden rounded-2xl bg-gradient-mountain p-7 text-white shadow-mountain">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold">Still have a question?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Our expedition experts answer personally — usually within a few hours.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={ENQUIRY_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-foreground transition-transform hover:scale-105"
                >
                  <ClipboardList className="h-4 w-4" /> Submit an Enquiry
                </a>
                <a
                  href="https://wa.link/d4d1pg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
