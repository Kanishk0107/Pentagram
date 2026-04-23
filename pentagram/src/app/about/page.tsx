// FILE: src/app/about/page.tsx
"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { useRef } from "react";

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <main className="min-h-screen bg-background overflow-hidden selection:bg-crimson selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="page-container relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-crimson mb-6"
            >
              Our Story
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-7xl lg:text-8xl text-obsidian leading-[1.05] tracking-tight mb-8"
            >
              Crafting <span className="italic text-obsidian-700 font-light">enduring</span> spaces with intelligence and art.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="font-body text-lg md:text-xl text-obsidian-400 max-w-2xl leading-relaxed"
            >
              Pentagram is a premium interior design studio based in Gurgaon. Backed by Verdoire Interiors and powered by DesignOS, we merge cutting-edge AI visualization with timeless craftsmanship.
            </motion.p>
          </motion.div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-crimson/[0.02] rounded-full blur-3xl -z-10" />
      </section>

      {/* Large Image Parallax */}
      <section ref={containerRef} className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
        <motion.div style={{ y: parallaxY }} className="absolute inset-[-10%] w-[120%] h-[120%]">
          <Image
            src="/portfolio/primanti-modern/hero.jpg"
            alt="Pentagram Design Studio Work"
            fill
            className="object-cover"
            priority
            quality={85}
          />
          <div className="absolute inset-0 bg-obsidian/20 mix-blend-multiply" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5">
              <h2 className="font-display text-4xl md:text-5xl text-obsidian mb-6 leading-tight">
                The Pentagram <br className="hidden md:block" /> Philosophy
              </h2>
              <div className="w-16 h-px bg-crimson mb-8" />
            </div>
            <div className="lg:col-span-7 space-y-8 font-body text-lg text-obsidian-600 leading-relaxed">
              <p>
                We believe that every space holds an untapped narrative. At Pentagram, our mission is to uncover that story and bring it to life through a meticulous balance of form, function, and feeling.
              </p>
              <p>
                What sets us apart is our foundation. Powered by <strong>DesignOS</strong>, we leverage advanced AI to visualize spaces with unprecedented accuracy before a single brick is laid. This ensures total transparency and allows our clients to walk through their dream homes virtually.
              </p>
              <p>
                Coupled with the execution excellence of <strong>Verdoire Interiors</strong>, our designs seamlessly transition from pixel-perfect renders to flawless physical reality. From sourcing the finest materials to managing complex installations, our turnkey approach means you do nothing but step into a beautifully finished home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Highlight Section */}
      <section className="py-24 bg-obsidian text-white">
        <div className="page-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 text-center divide-x-0 md:divide-x divide-white/10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-5xl md:text-7xl font-light text-crimson mb-2">50+</span>
              <span className="font-body text-sm uppercase tracking-wider text-white/50">Projects Delivered</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-5xl md:text-7xl font-light text-crimson mb-2">10</span>
              <span className="font-body text-sm uppercase tracking-wider text-white/50">Years Experience</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-5xl md:text-7xl font-light text-crimson mb-2">100%</span>
              <span className="font-body text-sm uppercase tracking-wider text-white/50">Turnkey Execution</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-5xl md:text-7xl font-light text-crimson mb-2">3D</span>
              <span className="font-body text-sm uppercase tracking-wider text-white/50">AI Visualization</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder / Team Note (Optional) */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="page-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block p-4 rounded-full bg-white shadow-sm mb-8">
              <Image
                src="/icon.svg"
                alt="Pentagram Icon"
                width={32}
                height={32}
                className="w-8 h-8 opacity-80"
              />
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-obsidian italic mb-8 leading-relaxed">
              "Design is not just what it looks like and feels like. Design is how it works. We engineer spaces that elevate the everyday human experience."
            </h3>
            <p className="font-body text-sm font-semibold uppercase tracking-widest text-obsidian">
              Kanishk &mdash; Principal Designer
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
