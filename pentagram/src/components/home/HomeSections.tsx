"use client";

// FILE: src/components/home/HomeSections.tsx
// All client-side animated sections for the Home Page.

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp, staggerContainer, viewportSettings } from "@/lib/motion";
import { SectionHeading, AnimatedCounter } from "@/components/ui";
import { STATS, NAV_ITEMS } from "@/lib/constants";

// Hero is now in Hero.tsx — exported from index below
// This file keeps ServicesPreview, StatsBand, CTASection
export { default as Hero } from "./Hero";

/* ——— SERVICES PREVIEW ——— */
export function ServicesPreview() {
  const services = NAV_ITEMS.find((n) => n.label === "Services")?.children || [];

  return (
    <section className="section-padding bg-ivory">
      <div className="page-container">
        <SectionHeading
          label="Expertise"
          title="Our Services"
          description="From concept to execution, we deliver end-to-end interior solutions tailored to your lifestyle."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((srv, i) => (
            <motion.div
              key={srv.href}
              variants={fadeUp}
              custom={i}
              className="group relative bg-white p-8 rounded-xl border border-linen hover:border-crimson/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-obsidian/[0.08] card-depth cursor-default"
            >
              <span className="font-display text-4xl text-linen font-bold mb-4 block group-hover:text-crimson/10 transition-colors duration-500">
                0{i + 1}
              </span>
              <h3 className="font-display text-xl text-obsidian mb-3 group-hover:text-crimson transition-colors duration-300">
                {srv.label}
              </h3>
              <p className="font-body text-sm text-obsidian-400 mb-6 line-clamp-3">
                {srv.description}
              </p>
              <Link
                href={srv.href}
                className="inline-flex items-center gap-2 font-body text-sm font-semibold text-crimson group/link"
              >
                Explore
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ——— STATS BAND ——— */
export function StatsBand() {
  return (
    <section className="py-20 bg-obsidian text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay" />
      <div className="page-container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 text-center border-y border-white/10 py-12">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl md:text-5xl lg:text-6xl text-crimson font-medium mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="font-body text-xs md:text-sm font-medium tracking-widest uppercase text-white/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ——— CTA SECTION ——— */
export function CTASection() {
  return (
    <section className="section-padding bg-ivory">
      <div className="page-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          variants={fadeUp}
          className="bg-obsidian rounded-2xl p-8 md:p-16 text-center relative overflow-hidden"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-display-sm text-white mb-6">
              Ready to construct your dream space?
            </h2>
            <p className="font-body text-white/70 mb-8">
              Use our AI-powered estimator to get a detailed cost breakdown in minutes, or connect with our designers today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/estimator" className="btn-primary w-full sm:w-auto">
                Get an Estimate
              </Link>
              <Link href="/contact" className="btn-ghost text-white border-white/20 hover:bg-white/10 w-full sm:w-auto">
                Contact Us
              </Link>
            </div>
          </div>
          {/* Ambient glow — animated */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-crimson rounded-full blur-[120px] opacity-20 pointer-events-none cta-glow" />
        </motion.div>
      </div>
    </section>
  );
}
