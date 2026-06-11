import { createFileRoute } from "@tanstack/react-router";
import { SectionReveal } from "@/components/SectionReveal";
import ivory from "@/assets/laced-top-ivory.png";
import espresso from "@/assets/laced-top-espresso.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Lova Dusk" },
      { name: "description", content: "The story of Lova Dusk — a quiet luxury house designed for the in-between hours." },
      { property: "og:title", content: "About — Lova Dusk" },
      { property: "og:description", content: "Quiet luxury, made with intent." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 lg:px-10 py-28 text-center">
        <SectionReveal>
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Our Story</p>
          <h1 className="font-serif text-5xl md:text-6xl mt-6 leading-tight">
            The hour between<br /><em className="font-script text-6xl md:text-7xl text-accent">day & night.</em>
          </h1>
          <p className="mt-10 text-lg leading-relaxed text-foreground/80 max-w-2xl mx-auto">
            Lova Dusk is born from the quiet beauty of dusk — that fleeting moment where softness meets confidence.
            We create timeless clothing designed for individuals who appreciate understated luxury, comfort, and
            modern expression. Every piece reflects elegance, calm, and intentional design.
          </p>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
        <SectionReveal>
          <img src={ivory} alt="Laced top in ivory" className="w-full aspect-[4/5] object-cover bg-secondary" />
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Mission</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-3">Slow design, lasting pieces.</h2>
          <p className="mt-5 text-foreground/80 leading-relaxed">
            We design for the long arc — pieces that hold their shape, their colour, and their meaning across
            seasons. Each silhouette is studied, sampled, and refined until it earns its place in the wardrobe.
          </p>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-10 lg:gap-20 items-center py-28">
        <SectionReveal className="md:order-2">
          <img src={espresso} alt="Laced top in espresso" className="w-full aspect-[4/5] object-cover bg-secondary" />
        </SectionReveal>
        <SectionReveal delay={0.1} className="md:order-1">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Vision</p>
          <h2 className="font-serif text-3xl md:text-4xl mt-3">A wardrobe that whispers.</h2>
          <p className="mt-5 text-foreground/80 leading-relaxed">
            We believe in the quiet kind of confidence — clothing that does not announce itself, but stays with
            you. Lova Dusk exists for the moments between: morning light, evening conversation, the unhurried in-between.
          </p>
        </SectionReveal>
      </section>

      <section className="bg-secondary/50 py-28">
        <SectionReveal className="mx-auto max-w-3xl text-center px-6">
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Philosophy</p>
          <div className="mt-8 grid md:grid-cols-3 gap-10 text-left">
            {[
              { t: "Considered", d: "Every fabric, every seam, chosen for how it ages — not how it photographs." },
              { t: "Quiet", d: "No loud logos. No noise. Just material, line, and proportion." },
              { t: "Lived-in", d: "Pieces that earn their place, layer after layer, year after year." },
            ].map((b) => (
              <div key={b.t}>
                <h3 className="font-serif text-xl">{b.t}</h3>
                <p className="mt-3 text-sm text-foreground/80 leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
