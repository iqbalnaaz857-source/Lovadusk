import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { getProduct, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Bag — Lova Dusk" },
      { name: "description", content: "Your Lova Dusk bag." },
      { property: "og:title", content: "Bag — Lova Dusk" },
      { property: "og:description", content: "Your bag." },
      { property: "og:url", content: "/cart" },
    ],
    links: [{ rel: "canonical", href: "/cart" }],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, update, remove } = useCart();
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState<string | null>(null);

  const subtotal = items.reduce((s, i) => s + (getProduct(i.slug)?.price ?? 0) * i.qty, 0);
  const discount = applied === "DUSK10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 2000 || subtotal === 0 ? 0 : 150;
  const total = subtotal - discount + shipping;

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 lg:px-10 py-32 text-center">
        <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Bag</p>
        <h1 className="font-serif text-5xl md:text-6xl mt-4">Your bag is empty</h1>
        <p className="mt-4 text-muted-foreground">Begin with a piece from the collection.</p>
        <Link
          to="/shop"
          className="inline-block mt-10 bg-foreground text-background text-[11px] uppercase tracking-[0.28em] px-8 py-4 hover:bg-accent transition-colors"
        >
          Shop the Collection
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2">
        <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Checkout</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-4">Your Bag</h1>

        <ul className="mt-10 divide-y divide-border border-y border-border">
          {items.map((i) => {
            const p = getProduct(i.slug);
            if (!p) return null;
            return (
              <li key={i.slug + i.size} className="py-6 flex gap-6">
                <img src={p.image} alt={p.name} className="w-28 h-36 object-cover bg-secondary" />
                <div className="flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl">{p.name}</h3>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mt-1">
                        {p.color} · Size {i.size}
                      </p>
                    </div>
                    <button onClick={() => remove(i.slug, i.size)} aria-label="Remove" className="p-1 text-muted-foreground hover:text-foreground">
                      <X className="h-4 w-4" strokeWidth={1.25} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    <div className="inline-flex items-center border border-border">
                      <button onClick={() => update(i.slug, i.size, i.qty - 1)} className="p-2 hover:bg-secondary" aria-label="Decrease">
                        <Minus className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                      <span className="px-3 text-sm tabular-nums">{i.qty}</span>
                      <button onClick={() => update(i.slug, i.size, i.qty + 1)} className="p-2 hover:bg-secondary" aria-label="Increase">
                        <Plus className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </div>
                    <p className="tabular-nums">{formatPrice(p.price * i.qty)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start bg-secondary/40 p-8">
        <h2 className="font-serif text-2xl">Order Summary</h2>

        <div className="mt-6">
          <label className="text-[11px] uppercase tracking-[0.22em]">Promo Code</label>
          <div className="mt-2 flex gap-2">
            <input
              value={promo}
              onChange={(e) => setPromo(e.target.value.toUpperCase())}
              placeholder="DUSK10"
              className="flex-1 bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm"
            />
            <button
              onClick={() => setApplied(promo)}
              className="text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-0.5"
            >
              Apply
            </button>
          </div>
          {applied && (
            <p className="mt-2 text-xs text-accent">
              {discount > 0 ? `Code "${applied}" applied — 10% off.` : `Code "${applied}" not valid.`}
            </p>
          )}
        </div>

        <dl className="mt-8 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Discount</dt>
              <dd className="tabular-nums">-{formatPrice(discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="tabular-nums">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
          </div>
          <div className="flex justify-between pt-3 border-t border-border text-base">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>

        <button className="mt-8 w-full bg-foreground text-background text-[11px] uppercase tracking-[0.28em] py-4 hover:bg-accent transition-colors">
          Proceed to Checkout
        </button>
        <Link
          to="/shop"
          className="block text-center mt-4 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground"
        >
          Continue Shopping
        </Link>
      </aside>
    </section>
  );
}
