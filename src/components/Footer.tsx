import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="font-script text-4xl mb-3">Lova Dusk</div>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Inspired by dusk, designed for you. Quiet luxury, made for the moments in between.
          </p>
        </div>
        <div>
          <h5 className="text-[11px] uppercase tracking-[0.22em] mb-4">Shop</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-accent">All Pieces</Link></li>
            <li><Link to="/size-chart" className="hover:text-accent">Size Chart</Link></li>
            <li><Link to="/returns" className="hover:text-accent">Returns</Link></li>
            <li><Link to="/payments" className="hover:text-accent">Payments</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-[11px] uppercase tracking-[0.22em] mb-4">House</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-accent">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
                <Instagram className="h-4 w-4" strokeWidth={1.25} /> Instagram
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-[11px] uppercase tracking-[0.22em] mb-4">Newsletter</h5>
          <p className="text-sm text-muted-foreground mb-3">
            Slow updates. New arrivals, soft drops.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex border-b border-foreground/40 py-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button className="text-[11px] uppercase tracking-[0.22em] hover:text-accent">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Lova Dusk. All rights reserved.</p>
          <p className="tracking-[0.18em] uppercase">Inspired by dusk, designed for you</p>
        </div>
      </div>
    </footer>
  );
}
