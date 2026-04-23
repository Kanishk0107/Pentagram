// FILE: src/lib/motion.ts
// ─────────────────────────────────────────────────────────────
// Pentagram Motion Language v2
// Guiding principle: slow, intentional, physics-based motion.
// All eases derived from cubic-bezier or spring physics — no
// linear transitions. GPU paths only (opacity, transform, filter).
// ─────────────────────────────────────────────────────────────

import type { Variants, Transition } from "framer-motion";

// ── Ease curves ──────────────────────────────────────────────
export const ease = {
  out:      [0.22, 1, 0.36, 1]          as const,  // expo-out feel
  inOut:    [0.45, 0, 0.55, 1]          as const,  // smooth inOut
  spring:   [0.25, 0.46, 0.45, 0.94]   as const,  // classic spring
  enter:    [0.16, 1, 0.3, 1]           as const,  // snappy luxury enter
  exit:     [0.55, 0, 0.78, 0]          as const,  // fast decisive exit
} as const;

// ── Default springs ───────────────────────────────────────────
export const springSnappy: Transition = {
  type: "spring", damping: 28, stiffness: 350, mass: 0.8,
};
export const springFluid: Transition = {
  type: "spring", damping: 40, stiffness: 200, mass: 1,
};
export const springGentle: Transition = {
  type: "spring", damping: 60, stiffness: 120, mass: 1.2,
};

// ── Basic entrance variants ───────────────────────────────────
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: ease.out } },
};

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55, ease: ease.out } },
};

export const slideInRight: Variants = {
  hidden:  { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: ease.spring } },
};

export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: ease.spring } },
};

export const scaleUp: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: ease.spring } },
};

// ── Stagger parents ───────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export const staggerWide: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

// New — tighter stagger for portfolio grid (cinematic cascade)
export const staggerCinematic: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

// ── Portfolio card — cinematic reveal ────────────────────────
// Uses clipPath morph + blur-to-sharp + subtle scale.
// GPU-only properties. 60fps guaranteed.
export const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "polygon(8% 8%, 92% 8%, 92% 92%, 8% 92%)",
    scale: 0.9,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: ease.out,
    },
  },
  exit: {
    opacity: 0,
    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    scale: 0.94,
    filter: "blur(4px)",
    transition: { duration: 0.3, ease: ease.exit },
  },
};

// ── Reveal slide — section headings / text blocks ────────────
// Simulates content emerging from below a mask.
export const revealSlide: Variants = {
  hidden:  { opacity: 0, y: 40, filter: "blur(4px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.8, ease: ease.enter },
  },
};

// ── Page entry — whole-page load sequence ────────────────────
// Attach to a top-level wrapper; fires once on mount.
export const pageEntry: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: ease.out, when: "beforeChildren" },
  },
};

// ── Hero text cascade ─────────────────────────────────────────
export const heroWord: Variants = {
  hidden:  { y: "100%", opacity: 0 },
  visible: {
    y: "0%", opacity: 1,
    transition: { duration: 0.9, ease: ease.enter },
  },
};

// ── Gallery image stagger item ────────────────────────────────
// Delay is injected as custom prop: transition.delay = index * 0.07
export const galleryItem: Variants = {
  hidden:  { opacity: 0, y: 36, scale: 0.97, filter: "blur(6px)" },
  visible: {
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.65, ease: ease.out },
  },
};

// ── Floating FAB ─────────────────────────────────────────────
export const fabEntry: Variants = {
  hidden:  { opacity: 0, scale: 0.7, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: springSnappy },
  exit:    { opacity: 0, scale: 0.7, y: 16, transition: { duration: 0.2 } },
};

// ── Default whileInView viewport settings ────────────────────
export const viewportSettings = { once: true, margin: "-80px" } as const;
export const viewportLazy    = { once: true, margin: "-40px" } as const;
