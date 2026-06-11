import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { SectionReveal } from "@/components/SectionReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lova Dusk — Inspired by dusk, designed for you" },
      { name: "description", content: "Quiet luxury clothing — the Lova Dusk house." },
      { property: "og:title", content: "Lova Dusk" },
      { property: "og:description", content: "Inspired by dusk, designed for you." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <>
      {/* Hero */}
      <section ref={ref} className="relative -mt-20 h-screen min-h-[640px] overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0"
          aria-hidden
        >
          <div className="absolute inset-0 bg-gradient-to-b from-secondary via-background to-background" />
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,var(--cocoa)_0%,transparent_55%)]" />
        </motion.div>

        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground"
          >
            The House of Lova Dusk
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-7xl sm:text-8xl md:text-[10rem] leading-none mt-6 text-foreground"
          >
            Lova Dusk
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-8 text-[12px] sm:text-sm uppercase tracking-[0.4em] text-foreground/80"
          >
            Inspired by Dusk, Designed for You
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              to="/shop"
              className="bg-foreground text-background text-[11px] uppercase tracking-[0.28em] px-8 py-4 hover:bg-accent transition-colors duration-500"
            >
              Shop Collection
            </Link>
            <Link
              to="/about"
              className="text-[11px] uppercase tracking-[0.28em] border-b border-foreground/60 pb-1 hover:border-accent hover:text-accent transition-colors"
            >
              Explore Our Story
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          Scroll
        </motion.div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
        <SectionReveal className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Chapter 01</p>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">The Laced Edit</h2>
          </div>
          <Link to="/shop" className="text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1">
            View All
          </Link>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial strip */}
      <section className="bg-secondary/50 py-28">
        <SectionReveal className="mx-auto max-w-3xl text-center px-6">
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Philosophy</p>
          <p className="font-serif text-3xl md:text-4xl mt-6 leading-relaxed italic">
            "Lova Dusk is born from the quiet beauty of dusk — that fleeting moment where softness meets confidence."
          </p>
          <Link
            to="/about"
            className="inline-block mt-10 text-[11px] uppercase tracking-[0.28em] border-b border-foreground pb-1"
          >
            Read the Story
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}
