import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { getProduct, formatPrice } from "@/lib/products";

export function CartDrawer() {
  const { open, setOpen, items, update, remove } = useCart();
  const subtotal = items.reduce((sum, i) => {
    const p = getProduct(i.slug);
    return sum + (p?.price ?? 0) * i.qty;
  }, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-foreground/30 z-50"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-md bg-background flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-border/60">
              <h3 className="font-serif text-xl">Your Bag</h3>
              <button aria-label="Close" onClick={() => setOpen(false)} className="p-2">
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                  <p className="text-muted-foreground">Your bag is empty.</p>
                  <Link
                    to="/shop"
                    onClick={() => setOpen(false)}
                    className="text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1"
                  >
                    Browse the collection
                  </Link>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => {
                    const p = getProduct(item.slug);
                    if (!p) return null;
                    return (
                      <li key={item.slug + item.size} className="flex gap-4">
                        <img src={p.image} alt={p.name} className="w-20 h-24 object-cover bg-secondary" />
                        <div className="flex-1">
                          <div className="flex justify-between gap-2">
                            <div>
                              <p className="font-serif">{p.name}</p>
                              <p className="text-xs text-muted-foreground uppercase tracking-[0.18em] mt-0.5">
                                {p.color} · {item.size}
                              </p>
                            </div>
                            <p className="text-sm tabular-nums">{formatPrice(p.price * item.qty)}</p>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-border">
                              <button
                                onClick={() => update(item.slug, item.size, item.qty - 1)}
                                className="p-1.5 hover:bg-secondary"
                                aria-label="Decrease"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                              <span className="px-3 text-sm tabular-nums">{item.qty}</span>
                              <button
                                onClick={() => update(item.slug, item.size, item.qty + 1)}
                                className="p-1.5 hover:bg-secondary"
                                aria-label="Increase"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                            </div>
                            <button
                              onClick={() => remove(item.slug, item.size)}
                              className="text-xs underline underline-offset-4 text-muted-foreground hover:text-foreground"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border/60 px-6 py-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Shipping & taxes calculated at checkout.
                </p>
                <Link
                  to="/cart"
                  onClick={() => setOpen(false)}
                  className="block text-center bg-foreground text-background text-[11px] uppercase tracking-[0.22em] py-4 hover:bg-accent transition-colors"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
