import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Size } from "./products";

export interface CartItem {
  slug: string;
  size: Size;
  qty: number;
}

interface CartState {
  items: CartItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, size: Size, qty?: number) => void;
  update: (slug: string, size: Size, qty: number) => void;
  remove: (slug: string, size: Size) => void;
  clear: () => void;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      open: false,
      setOpen: (v) => set({ open: v }),
      add: (slug, size, qty = 1) => {
        const items = [...get().items];
        const idx = items.findIndex((i) => i.slug === slug && i.size === size);
        if (idx >= 0) items[idx].qty += qty;
        else items.push({ slug, size, qty });
        set({ items, open: true });
      },
      update: (slug, size, qty) => {
        if (qty <= 0) return get().remove(slug, size);
        set({
          items: get().items.map((i) =>
            i.slug === slug && i.size === size ? { ...i, qty } : i
          ),
        });
      },
      remove: (slug, size) =>
        set({ items: get().items.filter((i) => !(i.slug === slug && i.size === size)) }),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((s, i) => s + i.qty, 0),
    }),
    { name: "lovadusk-cart" }
  )
);
