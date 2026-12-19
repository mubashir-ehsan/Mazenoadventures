import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Send, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    travelDate: "",
    people: "",
    enquiry: "",
    termsAccepted: false,
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
      toast({
        title: "Please accept the terms",
        description: "You must agree to the Terms of Service and Privacy Statement.",
        variant: "destructive",
      });
      return;
    }

    const subject = encodeURIComponent(`New Enquiry from ${formData.fullName}`);
    const body = encodeURIComponent(
      [
        `Full Name: ${formData.fullName}`,
        `Email: ${formData.email}`,
        `Travel Date: ${formData.travelDate}`,
        `People: ${formData.people}`,
        "",
        "Enquiry:",
        formData.enquiry,
      ].join("\n"),
    );
    window.location.href = `mailto:akhtarnagabarbat@gmail.com?subject=${subject}&body=${body}`;
    toast({ title: "Opening your email client…", description: "If it doesn't open, please configure a default mail app." });
    setFormData({ fullName: "", email: "", travelDate: "", people: "", enquiry: "", termsAccepted: false });
  };

  return (
    <section className="section bg-muted/40">
      <div className="container mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Start planning"
          title="Tell Us About Your Adventure"
          description="Share a few details and our expedition team will craft the right journey for you."
        />

        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-lift lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left panel */}
          <div className="relative isolate overflow-hidden bg-gradient-mountain p-8 text-white md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-sm">
                <ArrowUpRight className="h-3.5 w-3.5" /> We reply fast
              </span>
              <h3 className="font-display text-3xl font-extrabold leading-tight">
                Every great summit begins with a conversation.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Whether you're eyeing K2 or a first high-altitude trek, we'll build a safe,
                tailored plan around your goals and experience.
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

          {/* Form */}
          <Reveal className="p-8 md:p-12" delay={100}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm font-semibold">
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Your name"
                    className="h-11 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="h-11 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="travelDate" className="mb-2 block text-sm font-semibold">
                    Travel Date <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="travelDate"
                    type="date"
                    required
                    value={formData.travelDate}
                    onChange={(e) => setFormData((p) => ({ ...p, travelDate: e.target.value }))}
                    className="h-11 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="people" className="mb-2 block text-sm font-semibold">
                    Group Size <span className="text-destructive">*</span>
                  </label>
                  <Select
                    value={formData.people}
                    onValueChange={(value) => setFormData((p) => ({ ...p, people: value }))}
                  >
                    <SelectTrigger id="people" className="h-11 rounded-lg" aria-label="Number of people">
                      <SelectValue placeholder="Select group size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Just me</SelectItem>
                      <SelectItem value="2-4">2–4 people</SelectItem>
                      <SelectItem value="5-10">5–10 people</SelectItem>
                      <SelectItem value="10+">10+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label htmlFor="enquiry" className="mb-2 block text-sm font-semibold">
                  Your Enquiry <span className="text-destructive">*</span>
                </label>
                <Textarea
                  id="enquiry"
                  required
                  value={formData.enquiry}
                  onChange={(e) => setFormData((p) => ({ ...p, enquiry: e.target.value }))}
                  placeholder="Tell us about your goals, experience and any questions…"
                  rows={5}
                  className="rounded-lg"
                />
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="terms"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) =>
                    setFormData((p) => ({ ...p, termsAccepted: Boolean(checked) }))
                  }
                  className="mt-0.5"
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground">
                  I agree to the Terms of Service and Privacy Statement.{" "}
                  <span className="text-destructive">*</span>
                </label>
              </div>

              <Button type="submit" variant="mountain" size="lg" className="h-12 w-full rounded-xl font-bold">
                <Send className="mr-2 h-4 w-4" /> Send Enquiry
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;
