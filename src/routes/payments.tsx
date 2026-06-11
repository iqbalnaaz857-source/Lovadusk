import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, Smartphone, Landmark, Wallet, Banknote } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";

export const Route = createFileRoute("/payments")({
  head: () => ({
    meta: [
      { title: "Payments — Lova Dusk" },
      { name: "description", content: "Accepted payment methods at Lova Dusk." },
      { property: "og:title", content: "Payments — Lova Dusk" },
      { property: "og:description", content: "UPI, cards, net banking, wallets, and COD." },
      { property: "og:url", content: "/payments" },
    ],
    links: [{ rel: "canonical", href: "/payments" }],
  }),
  component: Payments,
});

const methods = [
  { icon: Smartphone, t: "UPI", d: "Google Pay, PhonePe, Paytm, BHIM and other UPI apps." },
  { icon: CreditCard, t: "Credit & Debit Cards", d: "Visa, Mastercard, Amex, RuPay — all major cards accepted." },
  { icon: Landmark, t: "Net Banking", d: "Direct transfers from all leading Indian banks." },
  { icon: Wallet, t: "Wallets", d: "Paytm, Amazon Pay, Mobikwik, and other supported wallets." },
  { icon: Banknote, t: "Cash on Delivery", d: "Available on orders below ₹10,000 across most pin codes." },
];

function Payments() {
  return (
    <section className="mx-auto max-w-5xl px-6 lg:px-10 py-20">
      <SectionReveal>
        <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Checkout</p>
        <h1 className="font-serif text-5xl md:text-6xl mt-4">Payment Methods</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          Secure, encrypted payments through our trusted payment partners.
        </p>
      </SectionReveal>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {methods.map((m, i) => (
          <SectionReveal key={m.t} delay={i * 0.05}>
            <div className="border border-border bg-background p-8 h-full hover:border-foreground transition-colors">
              <m.icon className="h-7 w-7 text-accent" strokeWidth={1.25} />
              <h3 className="font-serif text-xl mt-5">{m.t}</h3>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{m.d}</p>
            </div>
          </SectionReveal>
        ))}
      </div>

      <SectionReveal className="mt-16 text-sm text-muted-foreground max-w-xl">
        All transactions are processed through PCI-DSS compliant gateways. Your payment details are never stored on our servers.
      </SectionReveal>
    </section>
  );
}
