// FILE: src/app/portfolio/page.tsx
// Portfolio listing page.

import type { Metadata } from "next";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Pentagram's luxury interior design portfolio — residential villas, premium apartments, and bespoke spaces across Gurgaon and Delhi NCR.",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      {/* Hero header */}
      <section className="pt-12 pb-16 bg-obsidian text-center relative overflow-hidden">
        <div className="page-container relative z-10">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-crimson mb-4 block">
            Our Work
          </span>
          <h1 className="font-display text-display-lg text-white mb-4">
            Portfolio
          </h1>
          <p className="font-body text-base text-white/60 max-w-xl mx-auto">
            Thirteen stories of transformation — each space a testament to
            craft, material intelligence, and the art of living well.
          </p>
        </div>
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-crimson/10 rounded-full blur-[120px] pointer-events-none" />
      </section>

      {/* Grid */}
      <section className="section-padding bg-ivory">
        <div className="page-container">
          <PortfolioGrid />
        </div>
      </section>
    </main>
  );
}
