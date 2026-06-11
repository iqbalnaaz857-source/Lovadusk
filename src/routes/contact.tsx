import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, Instagram, MapPin, Clock, Plus } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Lova Dusk" },
      { name: "description", content: "Get in touch with Lova Dusk." },
      { property: "og:title", content: "Contact — Lova Dusk" },
      { property: "og:description", content: "Write to us." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const faqs = [
  { q: "How long does shipping take?", a: "Orders are dispatched within 2 business days and delivered in 4–7 days across India." },
  { q: "Do you ship internationally?", a: "Not yet — international shipping is coming soon. Join our newsletter to be notified." },
  { q: "How do I track my order?", a: "Once dispatched, you'll receive a tracking link via email and SMS." },
  { q: "Can I modify or cancel my order?", a: "Yes, within 12 hours of placing the order. Reach out to care@lovadusk.com." },
];

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-16">
        <SectionReveal>
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Contact</p>
          <h1 className="font-serif text-5xl md:text-6xl mt-4">Write to us.</h1>
          <p className="mt-4 text-muted-foreground max-w-md">
            For orders, sizing, press, or simply to say hello — we read every message.
          </p>

          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex items-start gap-4">
              <Mail className="h-5 w-5 mt-0.5 text-accent" strokeWidth={1.25} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Email</p>
                <a href="mailto:care@lovadusk.com" className="hover:text-accent">care@lovadusk.com</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Phone className="h-5 w-5 mt-0.5 text-accent" strokeWidth={1.25} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Phone</p>
                <a href="tel:+910000000000" className="hover:text-accent">+91 00000 00000</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Instagram className="h-5 w-5 mt-0.5 text-accent" strokeWidth={1.25} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Instagram</p>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-accent">@lovadusk</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Clock className="h-5 w-5 mt-0.5 text-accent" strokeWidth={1.25} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Hours</p>
                <p>Mon — Sat, 10:00 — 18:00 IST</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <MapPin className="h-5 w-5 mt-0.5 text-accent" strokeWidth={1.25} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Studio</p>
                <p>Mumbai, India</p>
              </div>
            </li>
          </ul>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-secondary/40 p-8 lg:p-10 space-y-5"
          >
            <div>
              <label className="text-[11px] uppercase tracking-[0.22em]">Name</label>
              <input required className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-[0.22em]">Email</label>
              <input required type="email" className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-[0.22em]">Subject</label>
              <input className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-[0.22em]">Message</label>
              <textarea required rows={5} className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 resize-none" />
            </div>
            <button
              type="submit"
              className="bg-foreground text-background text-[11px] uppercase tracking-[0.28em] py-4 px-8 hover:bg-accent transition-colors"
            >
              {sent ? "Sent — thank you" : "Send Message"}
            </button>
          </form>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 lg:px-10 py-20">
        <SectionReveal>
          <h2 className="font-serif text-3xl md:text-4xl">Frequently Asked</h2>
        </SectionReveal>
        <div className="mt-10 border-t border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border py-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="font-serif text-lg">{f.q}</span>
                <Plus className="h-4 w-4 group-open:rotate-45 transition-transform" strokeWidth={1.25} />
              </summary>
              <p className="mt-3 text-sm text-foreground/80 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
