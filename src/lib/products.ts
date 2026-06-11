import espresso from "@/assets/laced-top-espresso.png";
import noir from "@/assets/laced-top-noir.png";
import ivory from "@/assets/laced-top-ivory.png";

export type Size = "S" | "M" | "L" | "XL" | "XXL";

export interface Product {
  slug: string;
  name: string;
  color: string;
  price: number;
  image: string;
  category: string;
  description: string;
  sizes: Size[];
}

export const SIZES: Size[] = ["S", "M", "L", "XL", "XXL"];

export const products: Product[] = [
  {
    slug: "laced-top-espresso",
    name: "Laced Top",
    color: "Espresso",
    price: 2499,
    image: espresso,
    category: "Tops",
    description:
      "An asymmetric satin top finished with delicate eyelash lace. Cut for a relaxed silhouette with a softly bias-trimmed hem.",
    sizes: SIZES,
  },
  {
    slug: "laced-top-noir",
    name: "Laced Top",
    color: "Noir",
    price: 2499,
    image: noir,
    category: "Tops",
    description:
      "Our signature laced top in deep noir — a quiet, evening-ready piece with hand-finished lace cuffs and asymmetric hem.",
    sizes: SIZES,
  },
  {
    slug: "laced-top-ivory",
    name: "Laced Top",
    color: "Ivory",
    price: 2499,
    image: ivory,
    category: "Tops",
    description:
      "Soft ivory satin with vintage-inspired lace detailing. A weightless layer designed for slow mornings and softer evenings.",
    sizes: SIZES,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
