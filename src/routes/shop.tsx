import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import type { Product } from "@/lib/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Lova Dusk" },
      { name: "description", content: "Browse the Lova Dusk collection — quiet luxury pieces, made to last." },
      { property: "og:title", content: "Shop — Lova Dusk" },
      { property: "og:description", content: "The Lova Dusk collection." },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

const categories = ["All", "Tops"] as const;

function Shop() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [quick, setQuick] = useState<Product | null>(null);

  const filtered = useMemo(
    () => (cat === "All" ? products : products.filter((p) => p.category === cat)),
    [cat]
  );

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Collection</p>
        <h1 className="font-serif text-5xl md:text-6xl mt-4">The Edit</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          A small, intentional selection. Each piece designed slowly and built to last.
        </p>

        <div className="mt-10 flex items-center gap-6 border-b border-border pb-4">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-[11px] uppercase tracking-[0.22em] pb-1 border-b transition-colors ${
                cat === c ? "border-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto text-xs text-muted-foreground">{filtered.length} pieces</span>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} onQuickView={setQuick} />
          ))}
        </div>
      </section>

      <QuickViewModal product={quick} onClose={() => setQuick(null)} />
    </>
  );
}
