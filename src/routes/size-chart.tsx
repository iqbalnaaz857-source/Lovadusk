import { createFileRoute } from "@tanstack/react-router";
import { SectionReveal } from "@/components/SectionReveal";

export const Route = createFileRoute("/size-chart")({
  head: () => ({
    meta: [
      { title: "Size Chart — Lova Dusk" },
      { name: "description", content: "Measurements for all Lova Dusk pieces." },
      { property: "og:title", content: "Size Chart — Lova Dusk" },
      { property: "og:description", content: "Measurements for Lova Dusk pieces." },
      { property: "og:url", content: "/size-chart" },
    ],
    links: [{ rel: "canonical", href: "/size-chart" }],
  }),
  component: SizeChart,
});

const rows = [
  { size: "S", bust: 36, length: 25, sleeve: 23, shoulder: 15 },
  { size: "M", bust: 38, length: 25.5, sleeve: 23.5, shoulder: 15.5 },
  { size: "L", bust: 40, length: 26, sleeve: 24, shoulder: 16 },
  { size: "XL", bust: 42, length: 26.5, sleeve: 24.5, shoulder: 16.5 },
  { size: "XXL", bust: 44, length: 27, sleeve: 25, shoulder: 17 },
];

function SizeChart() {
  return (
    <section className="mx-auto max-w-4xl px-6 lg:px-10 py-20">
      <SectionReveal>
        <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Fit</p>
        <h1 className="font-serif text-5xl md:text-6xl mt-4">Size Chart</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          All measurements in inches. Our pieces are designed with a relaxed silhouette — size down for a closer fit.
        </p>
      </SectionReveal>

      <SectionReveal className="mt-14">
        <h2 className="font-serif text-2xl">Laced Top</h2>
        <div className="mt-6 overflow-x-auto border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary/60 text-left">
                <th className="px-5 py-4 font-medium text-[11px] uppercase tracking-[0.22em]">Size</th>
                <th className="px-5 py-4 font-medium text-[11px] uppercase tracking-[0.22em]">Bust</th>
                <th className="px-5 py-4 font-medium text-[11px] uppercase tracking-[0.22em]">Length</th>
                <th className="px-5 py-4 font-medium text-[11px] uppercase tracking-[0.22em]">Sleeve</th>
                <th className="px-5 py-4 font-medium text-[11px] uppercase tracking-[0.22em]">Shoulder</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.size} className="border-t border-border">
                  <td className="px-5 py-4 font-serif text-lg">{r.size}</td>
                  <td className="px-5 py-4 tabular-nums">{r.bust}"</td>
                  <td className="px-5 py-4 tabular-nums">{r.length}"</td>
                  <td className="px-5 py-4 tabular-nums">{r.sleeve}"</td>
                  <td className="px-5 py-4 tabular-nums">{r.shoulder}"</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionReveal>

      <SectionReveal className="mt-16">
        <h3 className="font-serif text-xl">How to measure</h3>
        <ul className="mt-5 space-y-3 text-foreground/80 text-sm leading-relaxed">
          <li><strong className="font-medium">Bust</strong> — measure around the fullest part of your bust, keeping the tape level.</li>
          <li><strong className="font-medium">Length</strong> — measured from the highest shoulder seam to the longest point of the hem.</li>
          <li><strong className="font-medium">Sleeve</strong> — from shoulder seam to the cuff edge.</li>
          <li><strong className="font-medium">Shoulder</strong> — across the back, from shoulder seam to shoulder seam.</li>
        </ul>
      </SectionReveal>
    </section>
  );
}
