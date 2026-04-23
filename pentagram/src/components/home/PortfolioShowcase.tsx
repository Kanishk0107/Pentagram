"use client";

// FILE: src/components/home/PortfolioShowcase.tsx
// Horizontal scroll reel for homepage — optimised:
//   • Single useScroll + useTransform (no springs = no extra frames)
//   • Images: lazy after index 3, quality 65 with sizes hint
//   • GPU-accelerated: will-change:transform on the strip only
//   • Hover overlay is pure CSS transition — zero JS per frame

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SHOWCASE_IMAGES } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui";

export default function PortfolioShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Direct transform — no spring, smoother at lower CPU cost
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-22%"]);

  return (
    <section
      ref={containerRef}
      className="section-padding bg-white overflow-hidden"
    >
      <div className="page-container mb-12">
        <SectionHeading
          label="Portfolio"
          title="Spaces We've Crafted"
          description="A glimpse into our world — each project a story of collaboration, craft, and conviction."
          align="left"
        />
      </div>

      {/* Horizontal reel — GPU layer */}
      <motion.div
        style={{ x, willChange: "transform" }}
        className="flex gap-5 pl-8 md:pl-16 pr-32"
      >
        {SHOWCASE_IMAGES.map((img, i) => (
          <Link
            key={img.slug}
            href={`/portfolio/${img.slug}`}
            className="group relative flex-shrink-0 w-[280px] md:w-[380px] lg:w-[460px] aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              quality={65}
              loading={i < 4 ? "eager" : "lazy"}
              sizes="(max-width: 768px) 280px, (max-width: 1024px) 380px, 460px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
            />

            {/* Overlay — CSS only, no JS */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <p className="font-body text-[10px] uppercase tracking-widest text-crimson mb-1">
                {img.location}
              </p>
              <h3 className="font-display text-xl text-white flex items-center gap-2">
                {img.title}
                <ArrowUpRight className="h-4 w-4 opacity-70 shrink-0" />
              </h3>
            </div>

            {/* Ghost number */}
            <span
              className="absolute top-4 right-4 font-display text-6xl font-bold text-white/10 group-hover:text-white/20 transition-colors duration-500 select-none pointer-events-none"
              aria-hidden
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </Link>
        ))}
      </motion.div>

      {/* CTA */}
      <div className="page-container mt-12 text-center">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 font-body text-sm font-semibold text-obsidian hover:text-crimson transition-colors border-b border-obsidian/20 hover:border-crimson pb-1"
        >
          View All Projects
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
