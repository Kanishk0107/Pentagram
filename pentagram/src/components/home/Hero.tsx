"use client";

// FILE: src/components/home/Hero.tsx
// Cinematic hero section — editorial full-bleed with:
//   • Multi-layer parallax background
//   • Typewriter-style word morphing
//   • Floating "Estimate Calculator" pill button (left side)
//   • Scroll-cue animation

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Calculator, ArrowDown, ArrowUpRight } from "lucide-react";

/* ——————————————————————————————————————————
   MORPHING WORD — cycles through a word list
   with a clip-reveal morphing transition
   —————————————————————————————————————————— */
const MORPH_WORDS = ["Spaces", "Homes", "Studios", "Retreats", "Offices"];

function MorphWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % MORPH_WORDS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={MORPH_WORDS[index]}
          initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-110%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="block italic text-crimson"
        >
          {MORPH_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ——————————————————————————————————————————
   FLOATING ESTIMATE CALCULATOR BUTTON
   Left side, fixed during hero view
   —————————————————————————————————————————— */
function EstimateFloatingButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40"
    >
      <Link href="/estimator" aria-label="Open Estimate Calculator">
        <motion.div
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          className="group relative flex items-center overflow-hidden cursor-pointer"
        >
          {/* Main pill */}
          <motion.div
            animate={{ width: hovered ? "auto" : "52px" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center bg-crimson shadow-2xl shadow-crimson/30 overflow-hidden rounded-r-full"
            style={{ minWidth: "52px" }}
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-[52px] h-[52px] shrink-0">
              <Calculator className="h-5 w-5 text-white" />
            </div>

            {/* Label — slides in on hover */}
            <motion.span
              animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="font-body text-sm font-semibold text-white pr-5 whitespace-nowrap"
            >
              Estimate Calculator
            </motion.span>
          </motion.div>

          {/* Subtle glow pulse (always on) */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-crimson rounded-r-full pointer-events-none"
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}

/* ——————————————————————————————————————————
   PARALLAX HERO
   —————————————————————————————————————————— */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Smooth parallax values
  const rawY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgY = useSpring(rawY, { stiffness: 50, damping: 20 });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      <EstimateFloatingButton />

      <section
        ref={containerRef}
        className="relative h-screen min-h-[700px] lg:min-h-[800px] flex items-center justify-center overflow-hidden"
        aria-label="Hero"
      >
        {/* ——— Multi-layer background ——— */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-[-10%] will-change-transform"
        >
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=90&w=2800&auto=format&fit=crop"
            alt="Pentagram — Luxury Interior Design"
            fill
            priority
            quality={90}
            className="object-cover"
          />
          {/* Deep dark overlay for editorial feel */}
          <div className="absolute inset-0 bg-obsidian/65" />
          {/* Dramatic vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(15,15,15,0.8)_100%)]" />
          {/* Warm gradient from bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-90" />
          {/* Left-side crimson bleed */}
          <div className="absolute inset-0 bg-gradient-to-r from-crimson/10 via-transparent to-transparent" />
        </motion.div>

        {/* ——— Decorative horizontal rule ——— */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="absolute top-[30%] left-0 w-[25vw] h-px bg-gradient-to-r from-crimson/0 via-crimson/60 to-crimson/0 hidden lg:block"
        />
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.7, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "right" }}
          className="absolute top-[30%] right-0 w-[25vw] h-px bg-gradient-to-l from-crimson/0 via-white/20 to-white/0 hidden lg:block"
        />

        {/* ——— Main content ——— */}
        <motion.div
          style={{ y: textY, opacity }}
          className="relative z-10 w-full page-container pt-24"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="flex items-center gap-4 justify-center mb-8"
          >
            <span className="h-px w-12 bg-crimson" />
            <p className="font-body text-xs font-semibold uppercase tracking-[0.4em] text-linen/80">
              Gurgaon&apos;s Premier Design Studio
            </p>
            <span className="h-px w-12 bg-crimson" />
          </motion.div>

          {/* Headline — editorial scale */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-center leading-[1.0] tracking-tight text-white mb-10
              text-[clamp(2.8rem,8vw,7.5rem)]"
          >
            We craft&nbsp;
            <MorphWord />
            <br className="hidden sm:block" />
            that <span className="text-white/90">inspire.</span>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="font-body text-center text-base md:text-lg text-white/55 max-w-xl mx-auto leading-relaxed mb-12"
          >
            Bespoke interiors engineered with intelligence — from first sketch to
            final handover.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/portfolio"
              className="group relative flex items-center gap-2 px-8 py-4 bg-white text-obsidian font-body font-semibold text-sm tracking-wide rounded-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-white/10"
            >
              {/* Fill on hover */}
              <span className="absolute inset-0 bg-crimson translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                View Portfolio
              </span>
              <ArrowUpRight className="relative z-10 h-4 w-4 group-hover:text-white transition-colors duration-300" />
            </Link>

            <Link
              href="/contact"
              className="flex items-center gap-2 px-8 py-4 border border-white/25 text-white font-body font-medium text-sm tracking-wide rounded-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Book a Consultation
            </Link>
          </motion.div>

          {/* ——— Scroll cue ——— */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.7 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <p className="font-body text-[10px] uppercase tracking-[0.3em] text-white/30">
              Scroll
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-4 w-4 text-white/30" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ——— Corner stat badges ——— */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="absolute bottom-16 right-8 lg:right-16 z-20 hidden md:block"
        >
          <div className="flex flex-col gap-3">
            {[
              { n: "200+", l: "Projects" },
              { n: "98%", l: "Satisfaction" },
            ].map(({ n, l }) => (
              <div
                key={l}
                className="flex items-baseline gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-sm"
              >
                <span className="font-display text-2xl text-crimson font-medium">
                  {n}
                </span>
                <span className="font-body text-xs text-white/40 uppercase tracking-widest">
                  {l}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
