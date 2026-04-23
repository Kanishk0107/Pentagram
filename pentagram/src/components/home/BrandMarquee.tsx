"use client";

import { useState } from "react";

const brands = [
  { name: "Hettich", file: "Hettich-Logo.png" },
  { name: "Häfele", file: "H%27A%27FELE.jpg" },
  { name: "Blum", file: "Blum.png" },
  { name: "Kajaria", file: "Kajaria.png" },
  { name: "Wakefit", file: "Wakefit.png" },
  { name: "Grohe", file: "Grohe.png" },
  { name: "Pidilite", file: "Pidilite.png" },
  { name: "Sirca", file: "sirca.png" },
  { name: "Asian Paints", file: "Asian Paints.jpg" },
  { name: "MYK Laticrete", file: "MYK Laticrete.png" },
  { name: "Aditya Birla Group", file: "Aditye Birla Group.jpg" },
  { name: "UltraTech", file: "UltraTech.png" },
  { name: "ACC", file: "ACC.png" },
  { name: "Greenlam", file: "Greenlam.png" },
  { name: "Merino", file: "Marino.png" },
  { name: "Centuryply", file: "Centuryply.png" },
];

const Logo = ({ brand }: { brand: { name: string; file: string } }) => {
  const [error, setError] = useState(false);

  return (
    <div className="flex items-center justify-center w-40 h-20 shrink-0 grayscale hover:grayscale-0 transition-all duration-300">
      {!error ? (
        <img
          src={`/logos/${brand.file}`}
          alt={`${brand.name} logo`}
          className="object-contain w-full h-full mix-blend-multiply"
          onError={() => setError(true)}
          loading="lazy"
        />
      ) : (
        <span className="text-xl font-bold font-display text-obsidian-300 opacity-60 whitespace-nowrap text-center">
          {brand.name}
        </span>
      )}
    </div>
  );
};

export default function BrandMarquee() {
  return (
    <section className="w-full overflow-hidden bg-white py-16 border-y border-border/40 relative">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
         <h3 className="text-sm uppercase tracking-[0.2em] text-obsidian-400 font-medium font-body">Trusted by the best</h3>
      </div>
      
      {/* Container with fade edges */}
      <div className="relative flex overflow-hidden w-full gap-12 before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-32 before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-32 after:bg-gradient-to-l after:from-white after:to-transparent" style={{ "--gap": "3rem" } as React.CSSProperties}>
        <div className="flex animate-marquee shrink-0 items-center justify-around gap-12">
          {brands.map((brand) => (
            <Logo key={`brand-1-${brand.name}`} brand={brand} />
          ))}
        </div>
        <div className="flex animate-marquee shrink-0 items-center justify-around gap-12" aria-hidden="true">
          {brands.map((brand) => (
            <Logo key={`brand-2-${brand.name}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
