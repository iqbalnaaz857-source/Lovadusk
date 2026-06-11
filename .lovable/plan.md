## Stack note

Your project is on **TanStack Start + React + Tailwind v4** (not Next.js). I'll deliver the same premium experience on this stack — file-based routing under `src/routes/`, Framer Motion for animation, localStorage for cart/wishlist (no backend needed for this scope).

## Brand system (src/styles.css)

- Cream `#F5EBDD` background, secondary `#EFE2D1`, brown text `#4A2E1F`, accent `#6B4226`, muted `#B89B84` — wired as oklch semantic tokens (`--background`, `--foreground`, `--primary`, `--accent`, `--muted`).
- Fonts via Google Fonts in `__root.tsx`: **Allura** (logo wordmark), **Playfair Display** (headings), **Inter** (body). Utility classes `font-script`, `font-serif`, `font-sans`.
- Shared motion primitives (fade-up, stagger, image zoom-on-hover).

## Products

Three variants of one product, copied from your uploads into `src/assets/`:
1. Laced Top — Espresso
2. Laced Top — Noir
3. Laced Top — Ivory

Each: price ₹2,499 (placeholder, easy to change), sizes **S / M / L / XL / XXL**, shared fabric/care copy.

## Routes (`src/routes/`)

```
__root.tsx          shell + Header + Footer + Cart drawer + fonts/meta
index.tsx           Home: hero (parallax + fade-in), featured trio, brand strip
about.tsx           Story, mission, vision, philosophy, editorial imagery
shop.tsx            3-card grid, hover zoom, wishlist heart, quick view modal
products.$slug.tsx  Gallery, size/qty, add to cart, buy now, accordions (fabric/shipping/care)
size-chart.tsx      Elegant table for Laced Top (S–XXL: bust, length, sleeve)
returns.tsx         7-day policy, conditions, timeline, exclusions
payments.tsx        UPI, Cards, Net Banking, Wallets, COD icon cards
contact.tsx         Form, details, hours, FAQ accordion
cart.tsx            Line items, qty, promo, summary, checkout UI
```

Each route gets unique `head()` meta (title, description, og:*).

## Components (`src/components/`)

- `Header.tsx` — sticky transparent → cream-on-scroll, animated underline nav, cart count badge
- `Footer.tsx` — script logo, links, socials, newsletter
- `ProductCard.tsx`, `QuickViewModal.tsx`, `ProductGallery.tsx`
- `CartDrawer.tsx` (slide-in from right)
- `SectionReveal.tsx` (Framer Motion scroll reveal)

## State

- `src/lib/cart-store.ts` and `wishlist-store.ts` — Zustand with `persist` middleware (localStorage). Exposes `add/remove/update/clear` + totals.
- Product catalog as typed const in `src/lib/products.ts`.

## Animations (Framer Motion, restrained)

- Hero text fade-up stagger, slow parallax on hero bg
- Scroll-triggered fade-up on sections
- Image scale 1→1.05 on card hover (700ms ease)
- Cart drawer slide, modal scale-in, button underline hover

## Dependencies to add

`framer-motion`, `zustand`. (lucide-react and shadcn primitives already present.)

## Out of scope

Real checkout/payment processing (UI only, per prompt), real backend, auth.

Confirm and I'll build it.