import { createFileRoute } from "@tanstack/react-router";
import { SectionReveal } from "@/components/SectionReveal";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Returns & Refunds — Lova Dusk" },
      { name: "description", content: "Our 7-day return and refund policy." },
      { property: "og:title", content: "Returns & Refunds — Lova Dusk" },
      { property: "og:description", content: "7-day returns on unused pieces." },
      { property: "og:url", content: "/returns" },
    ],
    links: [{ rel: "canonical", href: "/returns" }],
  }),
  component: Returns,
});

const blocks = [
  {
    t: "7-Day Return Window",
    d: "Returns are accepted within 7 days of delivery. Initiate from your order page or by writing to us.",
  },
  {
    t: "Condition",
    d: "Items must be unused, unwashed, and returned with original tags and packaging intact.",
  },
  {
    t: "Refund Timeline",
    d: "Once received and inspected, refunds are processed within 5–7 business days to the original payment method.",
  },
  {
    t: "Exchanges",
    d: "Size exchanges are complimentary, subject to stock availability. We cover return shipping for exchanges.",
  },
  {
    t: "Non-returnable",
    d: "Discounted items, accessories, and gift cards are final sale and not eligible for return.",
  },
  {
    t: "Claims",
    d: "For any damaged or defective pieces, write to care@lovadusk.com within 48 hours of delivery.",
  },
];

function Returns() {
  return (
    <section className="mx-auto max-w-4xl px-6 lg:px-10 py-20">
      <SectionReveal>
        <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Policy</p>
        <h1 className="font-serif text-5xl md:text-6xl mt-4">Returns & Refunds</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          We design slowly so you can wear longer. If something isn't quite right, here's how we handle it.
        </p>
      </SectionReveal>

      <div className="mt-14 grid md:grid-cols-2 gap-x-12 gap-y-10">
        {blocks.map((b, i) => (
          <SectionReveal key={b.t} delay={i * 0.05}>
            <h2 className="font-serif text-2xl">{b.t}</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed text-sm">{b.d}</p>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
