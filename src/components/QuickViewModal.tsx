import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";
import { useCart } from "@/lib/cart-store";

export function QuickViewModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [size, setSize] = useState<string>("M");
  const add = useCart((s) => s.add);

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/40 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="relative pointer-events-auto bg-background max-w-3xl w-full grid md:grid-cols-2 max-h-[90vh] overflow-auto">
              <button
                aria-label="Close"
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-background/80"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
              <img src={product.image} alt={product.name} className="w-full aspect-[4/5] object-cover bg-secondary" />
              <div className="p-8 lg:p-10 flex flex-col">
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {product.category}
                </p>
                <h3 className="font-serif text-3xl mt-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 uppercase tracking-[0.18em]">
                  {product.color}
                </p>
                <p className="mt-4 text-lg tabular-nums">{formatPrice(product.price)}</p>
                <p className="mt-6 text-sm leading-relaxed text-foreground/80">{product.description}</p>

                <div className="mt-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] mb-3">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`h-10 min-w-10 px-3 border text-sm transition-colors ${
                          size === s ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    add(product.slug, size as never);
                    onClose();
                  }}
                  className="mt-8 bg-foreground text-background text-[11px] uppercase tracking-[0.22em] py-4 hover:bg-accent transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
