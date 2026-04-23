"use client";

// FILE: src/components/portfolio/PortfolioGrid.tsx
// Premium motion enhanced:
//   • Cinematic stagger (index-scaled delay) on grid reveal
//   • cardReveal variant: blur → sharp + clipPath morph
//   • Magnetic depth on card hover (CSS preserve-3d, no JS per frame)
//   • FilterPill: spring-animated active indicator
//   • GPU-only properties throughout

import { useState, useMemo, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────
   MORPH + BLUR REVEAL — GPU path only
   ────────────────────────────────────────────── */
const cardReveal = {
  initial: {
    opacity: 0,
    clipPath: "polygon(8% 8%, 92% 8%, 92% 92%, 8% 92%)",
    scale: 0.9,
    filter: "blur(8px)",
  },
  animate: (i: number) => ({
    opacity: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      // Stagger: first cards instant, later ones cascade elegantly
      delay: Math.min(i * 0.07, 0.5),
    },
  }),
  exit: {
    opacity: 0,
    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    scale: 0.95,
    filter: "blur(4px)",
    transition: { duration: 0.28, ease: [0.55, 0, 0.78, 0] },
  },
};

/* ──────────────────────────────────────────────
   PROJECT CARD
   Pure-CSS 3D depth — no mousemove JS overhead.
   ────────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PORTFOLIO_PROJECTS)[number];
  index: number;
}) {
  const isLarge = index % 3 === 0;

  return (
    <motion.div
      layout={false}
      variants={cardReveal}
      initial="initial"
      animate="animate"
      exit="exit"
      custom={index}
      className="break-inside-avoid mb-5"
    >
      <Link href={`/portfolio/${project.slug}`} tabIndex={0}>
        {/*
          perspective + transform-style → CSS depth illusion on hover.
          The card-depth class in globals.css handles the lift/scale.
          No JS per frame — pure GPU compositing.
        */}
        <div
          className={cn(
            "group relative rounded-xl overflow-hidden cursor-pointer card-depth",
            "[perspective:900px] [transform-style:preserve-3d]",
            isLarge ? "aspect-[3/4]" : "aspect-[4/3]"
          )}
        >
          {/* Image — zoom on hover */}
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            quality={72}
            loading={index < 6 ? "eager" : "lazy"}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={cn(
              "object-cover will-change-transform",
              "transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              "group-hover:scale-[1.07]"
            )}
          />

          {/* Dark gradient — deepens on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500 ease-out" />

          {/* Crimson top accent line — width sweep */}
          <div className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-crimson to-[#e04080] group-hover:w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" />

          {/* Category chip — slides down on hover */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
            <span className="font-body text-[9px] uppercase tracking-[0.18em] bg-crimson/90 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
              {project.category}
            </span>
          </div>

          {/* Ghost index watermark */}
          <span
            className="absolute top-4 left-4 font-display font-bold text-white/[0.07] select-none leading-none pointer-events-none
              group-hover:text-white/[0.14] transition-colors duration-700
              text-7xl md:text-8xl"
            aria-hidden
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Info block — slides up on hover */}
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
            <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
              {/* Location */}
              <div className="flex items-center gap-1 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                <MapPin className="h-3 w-3 text-crimson" />
                <span className="font-body text-[10px] uppercase tracking-widest text-white/60">
                  {project.location}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-lg md:text-xl text-white mb-1 leading-snug">
                {project.title}
              </h3>

              {/* Meta */}
              <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-[160ms]">
                <span className="font-body text-xs text-white/50">{project.area}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="font-body text-xs text-white/50">{project.style}</span>
                <ArrowUpRight className="h-4 w-4 text-crimson ml-auto shrink-0 transition-transform duration-300 group-hover:rotate-45" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   FILTER PILL — spring animated active indicator
   ────────────────────────────────────────────── */
function FilterPill({
  cat,
  isActive,
  onClick,
}: {
  cat: { value: PortfolioCategory; label: string };
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={isActive}
      className={cn(
        "relative px-5 py-2.5 rounded-full font-body text-sm font-medium",
        "transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson",
        isActive
          ? "text-white"
          : "text-obsidian-500 hover:text-obsidian border border-linen hover:border-obsidian/20"
      )}
    >
      {isActive && (
        <motion.span
          layoutId="activeFilter"
          className="absolute inset-0 rounded-full bg-obsidian"
          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
        />
      )}
      <span className="relative z-10">{cat.label}</span>
    </button>
  );
}

/* ──────────────────────────────────────────────
   MAIN GRID
   ────────────────────────────────────────────── */
export default function PortfolioGrid() {
  const [active, setActive] = useState<PortfolioCategory>("all");
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(
    () =>
      active === "all"
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.category === active),
    [active]
  );

  const handleFilter = (val: PortfolioCategory) => {
    startTransition(() => setActive(val));
  };

  return (
    <div>
      {/* Filter pills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-center gap-3 mb-12"
      >
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <FilterPill
            key={cat.value}
            cat={cat}
            isActive={active === cat.value}
            onClick={() => handleFilter(cat.value)}
          />
        ))}
      </motion.div>

      {/* Masonry grid */}
      <div
        className={cn(
          "columns-1 md:columns-2 lg:columns-3 gap-5",
          isPending && "opacity-60 pointer-events-none"
        )}
        style={{ transition: "opacity 0.2s ease" }}
      >
        <AnimatePresence mode="sync">
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </AnimatePresence>
      </div>

      {/* Count */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-12 font-body text-sm text-obsidian-400"
      >
        Showing{" "}
        <span className="font-semibold text-obsidian">{filtered.length}</span>{" "}
        of{" "}
        <span className="font-semibold text-obsidian">
          {PORTFOLIO_PROJECTS.length}
        </span>{" "}
        projects
      </motion.p>
    </div>
  );
}
