"use client";

// FILE: src/components/portfolio/ProjectGallery.tsx
// Full-screen interactive project gallery with:
// - Cinematic hero parallax header  
// - Scroll-reveal image grid with stagger
// - Full-screen lightbox with keyboard navigation
// - Project metadata sidebar

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Ruler,
  Palette,
  Calendar,
  ArrowLeft,
  Maximize2,
} from "lucide-react";
import type { PortfolioProject } from "@/lib/portfolio-data";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

/* ——— Lightbox ——— */
function Lightbox({
  images,
  current,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  current: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed inset-0 z-50 bg-obsidian/97 backdrop-blur-2xl flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <motion.button
        onClick={onClose}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, type: "spring", damping: 20, stiffness: 300 }}
        className="absolute top-6 right-6 z-50 h-12 w-12 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-110 flex items-center justify-center transition-all duration-300"
      >
        <X className="h-5 w-5" />
      </motion.button>

      {/* Counter */}
      <div className="absolute top-6 left-6 z-50">
        <motion.span
          key={current}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-sm text-white/60"
        >
          {current + 1} / {images.length}
        </motion.span>
      </div>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 z-50 h-12 w-12 rounded-full bg-white/10 text-white hover:bg-crimson hover:scale-110 flex items-center justify-center transition-all duration-300"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Image — cross-dissolve with subtle zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.93, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[90vw] h-[85vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={images[current]}
            alt={`Gallery image ${current + 1}`}
            fill
            unoptimized={true}
            className="object-contain will-change-transform"
            sizes="90vw"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 z-50 h-12 w-12 rounded-full bg-white/10 text-white hover:bg-crimson hover:scale-110 flex items-center justify-center transition-all duration-300"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </motion.div>
  );
}

/* ——— Main Gallery ——— */
export default function ProjectGallery({
  project,
}: {
  project: PortfolioProject;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const openLightbox = useCallback((i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);
  const prevImage = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + project.images.length) % project.images.length);
  }, [project.images.length]);
  const nextImage = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % project.images.length);
  }, [project.images.length]);

  // Find prev/next project for navigation
  const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PORTFOLIO_PROJECTS[(idx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length];
  const nextProject = PORTFOLIO_PROJECTS[(idx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <>
      {/* ——— Cinematic Hero ——— */}
      <section ref={heroRef} className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            quality={75}
            className="object-cover will-change-transform"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-0 left-0 right-0 p-8 md:p-16"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-body text-sm text-white/60 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white font-medium mb-4">
            {project.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <span className="flex items-center gap-1.5 font-body text-sm text-white/60">
              <MapPin className="h-3.5 w-3.5 text-crimson" /> {project.location}
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm text-white/60">
              <Ruler className="h-3.5 w-3.5 text-crimson" /> {project.area}
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm text-white/60">
              <Palette className="h-3.5 w-3.5 text-crimson" /> {project.style}
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm text-white/60">
              <Calendar className="h-3.5 w-3.5 text-crimson" /> {project.year}
            </span>
          </div>
        </motion.div>
      </section>

      {/* ——— Description ——— */}
      <section className="section-padding bg-white">
        <div className="page-container max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-xl md:text-2xl text-obsidian leading-relaxed text-center"
          >
            {project.description}
          </motion.p>
        </div>
      </section>

      {/* ——— Image Gallery Grid ——— */}
      <section className="py-8 md:py-12 bg-ivory">
        <div className="page-container">
          <div className="columns-1 md:columns-2 gap-4 space-y-4">
            {project.images.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: Math.min(i * 0.08, 0.56),
                }}
                className="group relative rounded-lg overflow-hidden cursor-pointer break-inside-avoid"
                onClick={() => openLightbox(i)}
              >
                <Image
                  src={src}
                  alt={`${project.title} — View ${i + 1}`}
                  width={1200}
                  height={800}
                  quality={65}
                  priority={i < 2}
                  className="w-full h-auto object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] will-change-transform"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Overlay + icon */}
                <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/35 transition-colors duration-400 flex items-center justify-center">
                  <motion.div
                    initial={false}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100"
                  >
                    <Maximize2 className="h-7 w-7 text-white drop-shadow-lg" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Prev / Next project navigation ——— */}
      <section className="border-t border-linen bg-white">
        <div className="grid grid-cols-2">
          <Link
            href={`/portfolio/${prevProject.slug}`}
            className="group relative p-8 md:p-12 border-r border-linen hover:bg-ivory transition-colors duration-300"
          >
            <span className="font-body text-xs uppercase tracking-widest text-obsidian-300 mb-2 block">
              ← Previous
            </span>
            <span className="font-display text-lg md:text-xl text-obsidian group-hover:text-crimson transition-colors duration-300 link-sweep">
              {prevProject.title}
            </span>
          </Link>
          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="group relative p-8 md:p-12 text-right hover:bg-ivory transition-colors duration-300"
          >
            <span className="font-body text-xs uppercase tracking-widest text-obsidian-300 mb-2 block">
              Next →
            </span>
            <span className="font-display text-lg md:text-xl text-obsidian group-hover:text-crimson transition-colors duration-300 link-sweep">
              {nextProject.title}
            </span>
          </Link>
        </div>
      </section>

      {/* ——— Lightbox ——— */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={project.images}
            current={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </>
  );
}
