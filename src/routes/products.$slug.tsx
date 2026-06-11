import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { getProduct, formatPrice, products, type Size } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    const p = loaderData?.product;
    return {
      meta: [
        { title: p ? `${p.name} — ${p.color} | Lova Dusk` : "Lova Dusk" },
        { name: "description", content: p?.description ?? "" },
        { property: "og:title", content: p ? `${p.name} — ${p.color}` : "Lova Dusk" },
        { property: "og:description", content: p?.description ?? "" },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${params.slug}` },
        ...(p ? [{ property: "og:image" as const, content: p.image }] : []),
      ],
      links: [{ rel: "canonical", href: `/products/${params.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h2 className="font-serif text-3xl">Piece not found</h2>
      <Link to="/shop" className="mt-6 text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1">
        Back to shop
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-[60vh] flex items-center justify-center">
      <p className="text-muted-foreground">Unable to load this piece.</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [size, setSize] = useState<Size>("M");
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const wished = useWishlist((s) => s.slugs.includes(product.slug));
  const toggle = useWishlist((s) => s.toggle);
  const navigate = useNavigate();

  const related = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-12 grid md:grid-cols-2 gap-10 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="aspect-[4/5] bg-secondary overflow-hidden">
            <img src={product.image} alt={`${product.name} in ${product.color}`} className="w-full h-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {[product.image, product.image, product.image, product.image].map((src, i) => (
              <div key={i} className="aspect-square bg-secondary overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="md:sticky md:top-28 md:self-start"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">{product.category}</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-3">{product.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground uppercase tracking-[0.18em]">{product.color}</p>
          <p className="mt-5 text-xl tabular-nums">{formatPrice(product.price)}</p>

          <p className="mt-8 text-foreground/80 leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] uppercase tracking-[0.22em]">Size</p>
              <Link to="/size-chart" className="text-[11px] uppercase tracking-[0.22em] underline underline-offset-4 text-muted-foreground">
                Size Chart
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s: Size) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-11 min-w-11 px-4 border text-sm transition-colors ${
                    size === s ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="inline-flex items-center border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-secondary" aria-label="Decrease">
                <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <span className="px-4 text-sm tabular-nums">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-secondary" aria-label="Increase">
                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
            <button
              onClick={() => toggle(product.slug)}
              aria-label="Wishlist"
              className="p-3 border border-border hover:border-foreground transition-colors"
            >
              <Heart className="h-4 w-4" strokeWidth={1.25} fill={wished ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="mt-6 grid gap-3">
            <button
              onClick={() => add(product.slug, size, qty)}
              className="bg-foreground text-background text-[11px] uppercase tracking-[0.28em] py-4 hover:bg-accent transition-colors"
            >
              Add to Bag
            </button>
            <button
              onClick={() => {
                add(product.slug, size, qty);
                setOpen(false);
                navigate({ to: "/cart" });
              }}
              className="border border-foreground text-[11px] uppercase tracking-[0.28em] py-4 hover:bg-foreground hover:text-background transition-colors"
            >
              Buy Now
            </button>
          </div>

          <div className="mt-10 border-t border-border divide-y divide-border">
            {[
              { t: "Fabric & Details", d: "Crafted in a fluid satin with hand-finished eyelash lace trim. Lined for opacity. Asymmetric bias hem." },
              { t: "Shipping", d: "Complimentary shipping on all orders above ₹2,000. Dispatched within 2 business days, delivered in 4–7 days across India." },
              { t: "Care", d: "Dry clean preferred. Cool iron from reverse. Store flat to preserve the lace trim." },
            ].map((row) => (
              <details key={row.t} className="group py-5">
                <summary className="flex justify-between items-center cursor-pointer text-[12px] uppercase tracking-[0.22em] list-none">
                  {row.t}
                  <Plus className="h-4 w-4 group-open:rotate-45 transition-transform" strokeWidth={1.25} />
                </summary>
                <p className="mt-3 text-sm text-foreground/80 leading-relaxed">{row.d}</p>
              </details>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <h2 className="font-serif text-2xl md:text-3xl mb-10">You may also like</h2>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-16">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
