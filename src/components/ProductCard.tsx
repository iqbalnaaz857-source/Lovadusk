import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";
import { useWishlist } from "@/lib/wishlist-store";
import { useCart } from "@/lib/cart-store";

export function ProductCard({ product, onQuickView }: { product: Product; onQuickView?: (p: Product) => void }) {
  const wished = useWishlist((s) => s.slugs.includes(product.slug));
  const toggle = useWishlist((s) => s.toggle);
  const add = useCart((s) => s.add);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
          <img
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            loading="lazy"
          />
          <button
            aria-label="Wishlist"
            onClick={(e) => {
              e.preventDefault();
              toggle(product.slug);
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-background/70 backdrop-blur-sm hover:bg-background transition"
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.25}
              fill={wished ? "currentColor" : "none"}
            />
          </button>
          <div className="absolute inset-x-4 bottom-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  add(product.slug, "M");
                }}
                className="flex-1 bg-foreground text-background text-[11px] uppercase tracking-[0.22em] py-3 hover:bg-accent transition-colors"
              >
                Quick Add
              </button>
              {onQuickView && (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    onQuickView(product);
                  }}
                  className="px-4 bg-background/90 text-foreground text-[11px] uppercase tracking-[0.22em] hover:bg-background transition-colors"
                >
                  View
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-serif text-lg leading-tight">{product.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-[0.18em]">
            {product.color}
          </p>
        </div>
        <p className="text-sm tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </motion.div>
  );
}
